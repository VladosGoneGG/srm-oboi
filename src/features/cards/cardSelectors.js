import { createSelector } from '@reduxjs/toolkit'
import { cardApi } from './cardApi'

const EMPTY_ARR = []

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

// ✅ отфильтрованные/отсортированные карточки
export const selectFilteredSortedCards = createSelector(
	[selectAllCards, selectCardsFilters],
	(cards, f) => {
		let res = cards

		// 🧾 Тип клиента
		if (f.clientType) {
			res = res.filter(c => c.typeClient === f.clientType)
		}

		// 👤 Менеджер (фильтр по typeManager)
		if (f.managerName) {
			res = res.filter(
				c => String(c?.typeManager ?? '').trim() === f.managerName,
			)
		}

		return res
	},
)
