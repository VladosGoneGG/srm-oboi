import { createSelector } from '@reduxjs/toolkit'
import { cardApi } from './cardApi'

const EMPTY_ARR = []

// ✅ порядок этапов канбана (для сортировки)
const KANBAN_ORDER = [
	'Новый',
	'Переговоры',
	'Тестирует ИС',
	'Уже клиент',
	'Отказ',
	'Забытый',
	'На паузе',
	'Черный список',
	'Закрылись',
	'Напрямую',
]

// query без аргументов
export const selectGetAllCardsResult =
	cardApi.endpoints.getAllCards.select(undefined)

// ✅ только data (стабильная ссылка, без нового [] каждый раз)
export const selectAllCards = createSelector(
	selectGetAllCardsResult,
	res => res?.data ?? EMPTY_ARR,
)

export const selectCardsMeta = createSelector(selectGetAllCardsResult, res => ({
	isLoading: !!res?.isLoading,
	isFetching: !!res?.isFetching,
	isSuccess: !!res?.isSuccess,
	isError: !!res?.isError,
	error: res?.error ?? null,
}))

// ✅ factory selector по id (с нормализацией id)
export const makeSelectCardById = id =>
	createSelector(selectAllCards, cards => {
		if (id == null) return null
		const normId = typeof id === 'string' ? Number(id) : id
		return cards.find(c => c.id === normId) ?? null
	})

// ✅ фильтры из стора
export const selectCardsFilters = s => s.cardsFilters

// ✅ менеджеры, которые реально встречаются в карточках (берём typeManager)
export const selectManagersFromCards = createSelector(selectAllCards, cards => {
	const set = new Set()

	for (const c of cards) {
		const name = String(c?.typeManager ?? c?.managerName ?? '').trim()
		if (!name) continue
		set.add(name)
	}

	return Array.from(set).sort((a, b) => a.localeCompare(b))
})

// ✅ helper: ISO -> YYYY-MM-DD
const toDay = iso => (iso ? String(iso).slice(0, 10) : '')

// ✅ helper: чистим массив строк
const cleanArr = arr =>
	(Array.isArray(arr) ? arr : [])
		.map(x => String(x ?? '').trim())
		.filter(Boolean)

// ✅ helper: нормализация текста под поиск
const normText = v =>
	String(v ?? '')
		.toLowerCase()
		.replace(/ё/g, 'е')
		.replace(/\s+/g, ' ')
		.trim()

// ✅ КЭШ поисковой строки карточки (оптимизация)
const SEARCH_CACHE = new WeakMap()

const buildCardHaystack = card => {
	if (!card || typeof card !== 'object') return ''

	// кэш по ссылке на объект карточки
	const cached = SEARCH_CACHE.get(card)
	if (cached) return cached

	const parts = []

	// верх карточки
	parts.push(card.id)
	parts.push(card.nameClient)
	parts.push(card.typeClient)
	parts.push(card.statusCard)
	parts.push(card.typeManager)
	parts.push(card.managerName)
	parts.push(card.DescriptionClient)
	parts.push(card.createdManager)
	parts.push(card.created_at)
	parts.push(card.updated_at)

	// params (если есть массивы/строки)
	if (card.params && typeof card.params === 'object') {
		for (const [k, v] of Object.entries(card.params)) {
			parts.push(k)
			if (Array.isArray(v)) parts.push(...v)
			else parts.push(v)
		}
	}

	// settings.addresses: city, street, district, location, comment, building
	const addresses = card?.settings?.addresses ?? []
	if (Array.isArray(addresses)) {
		for (const a of addresses) {
			parts.push(a?.city)
			parts.push(a?.district)
			parts.push(a?.location)
			parts.push(a?.street)
			parts.push(a?.building)
			parts.push(a?.comment)
		}
	}

	// settings.contragents: name, inn, kpp
	const contragents = card?.settings?.contragents ?? []
	if (Array.isArray(contragents)) {
		for (const x of contragents) {
			parts.push(x?.name)
			parts.push(x?.inn)
			parts.push(x?.kpp)
			parts.push(x?.uid)
		}
	}

	// settings.users: firstName, lastName, phone, email, role
	const users = card?.settings?.users ?? []
	if (Array.isArray(users)) {
		for (const u of users) {
			parts.push(u?.role)
			parts.push(u?.firstName)
			parts.push(u?.lastName)
			parts.push(u?.phone)
			parts.push(u?.email)
		}
	}

	const hay = normText(parts.filter(Boolean).join(' '))
	SEARCH_CACHE.set(card, hay)
	return hay
}

const makeTokens = q =>
	normText(q)
		.split(' ')
		.map(s => s.trim())
		.filter(Boolean)

// ✅ отфильтрованные/отсортированные карточки
export const selectFilteredSortedCards = createSelector(
	[selectAllCards, selectCardsFilters],
	(cards, f) => {
		let res = cards

		// 🧾 Тип клиента
		if (f.clientType) {
			res = res.filter(c => c.typeClient === f.clientType)
		}

		// 👤 Менеджер (фильтр)
		if (f.managerId != null && f.managerId !== '') {
			const fid =
				typeof f.managerId === 'string' ? Number(f.managerId) : f.managerId
			res = res.filter(c => {
				const cid =
					typeof c?.managerId === 'string' ? Number(c.managerId) : c?.managerId
				return cid === fid
			})
		} else if (f.managerName) {
			const fname = String(f.managerName).trim()
			res = res.filter(c => {
				const n = String(c?.typeManager ?? c?.managerName ?? '').trim()
				return n === fname
			})
		}

		// ✅ статусы (multi)
		if (Array.isArray(f.statuses) && f.statuses.length > 0) {
			const set = new Set(f.statuses)
			res = res.filter(c => set.has(c.statusCard))
		}

		// ✅ даты создания (created_at)
		if (f.dateFrom) {
			res = res.filter(c => toDay(c.created_at) >= f.dateFrom)
		}
		if (f.dateTo) {
			res = res.filter(c => toDay(c.created_at) <= f.dateTo)
		}

		// ✅ города/округа — ищем по settings.addresses[]
		const cities = cleanArr(f.cities)
		const districts = cleanArr(f.districts)

		if (cities.length > 0) {
			const set = new Set(cities.map(normText))
			res = res.filter(c =>
				(c?.settings?.addresses ?? []).some(a => set.has(normText(a?.city))),
			)
		}

		if (districts.length > 0) {
			const set = new Set(districts.map(normText))
			res = res.filter(c =>
				(c?.settings?.addresses ?? []).some(a =>
					set.has(normText(a?.district)),
				),
			)
		}

		// ✅ ГЛОБАЛЬНЫЙ ПОИСК ПО КАРТОЧКЕ (оптимизированный)
		const tokens = makeTokens(f.search)
		if (tokens.length > 0) {
			res = res.filter(card => {
				const hay = buildCardHaystack(card)
				// все токены должны встретиться где угодно в карточке
				for (const t of tokens) {
					if (!hay.includes(t)) return false
				}
				return true
			})
		}

		// ✅ канбан-упорядочивание ПОСЛЕ всех фильтров
		if (String(f.sortBy || '').trim() === 'Этап канбана') {
			const order =
				f.kanbanOrder === 'desc' ? [...KANBAN_ORDER].reverse() : KANBAN_ORDER

			// группируем стабильно (внутри статуса порядок не меняем)
			const buckets = new Map()
			for (const status of order) buckets.set(status, [])

			for (const card of res) {
				const key = String(card?.statusCard ?? '').trim()
				if (buckets.has(key)) buckets.get(key).push(card)
			}

			// склеиваем только существующие (пустые пропускаем)
			const merged = []
			for (const status of order) {
				const arr = buckets.get(status)
				if (arr && arr.length) merged.push(...arr)
			}

			res = merged
		}

		return res
	},
)
