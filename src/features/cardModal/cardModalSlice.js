import { createSlice } from '@reduxjs/toolkit'

const emptyDraft = {
	cardId: null,
	mode: 'create',
	nameClient: '',
	typeClient: 'Салон',

	managerId: null,
	managerName: '',

	// ✅ статус
	statusCard: 'Новый',

	// ✅ meta
	createdAt: null,
	createdBy: '',
	updatedAt: null,
	updatedBy: '',

	// ✅ чекбоксы (params)
	params: {
		Loymina: [],
		Milassa: [],
		Документы: [],
	},

	// если у тебя есть:
	descriptionClient: '',
}

const cardModalSlice = createSlice({
	name: 'cardModal',
	initialState: {
		open: false,
		...emptyDraft,
	},
	reducers: {
		openCreate: state => {
			state.open = true
			state.cardId = null
			state.mode = 'create'
			state.nameClient = ''
			state.typeClient = 'Салон'
			state.managerId = null
			state.managerName = ''

			// ✅ статус по умолчанию для новой
			state.statusCard = 'Новый'

			// ✅ meta: при создании пусто (поставим при Save)
			state.createdAt = null
			state.createdBy = ''
			state.updatedAt = null
			state.updatedBy = ''

			// ✅ params reset
			state.params = { Loymina: [], Milassa: [], Документы: [] }

			state.descriptionClient = ''
		},
		setDescriptionClient: (state, action) => {
			state.descriptionClient = action.payload ?? ''
		},
		setParams: (state, action) => {
			// ожидаем объект вида: { Loymina: [], Milassa: [], Документы: [] }
			state.params = action.payload || {
				Loymina: [],
				Milassa: [],
				Документы: [],
			}
		},
		setStatusCard: (state, action) => {
			state.statusCard = action.payload || 'Новый'
		},

		setStatusFromCard: (state, action) => {
			const card = action.payload
			// поддержим оба варианта: card.statusCard или card.statusCard внутри meta/и т.д.
			state.statusCard =
				card?.statusCard ??
				card?.meta?.statusCard ??
				state.statusCard ??
				'Новый'
		},

		toggleParam: (state, action) => {
			// ожидаем: { group: 'Loymina' | 'Milassa' | 'Документы', value: string }
			const { group, value } = action.payload || {}
			if (!group || !value) return

			if (!state.params)
				state.params = { Loymina: [], Milassa: [], Документы: [] }
			if (!Array.isArray(state.params[group])) state.params[group] = []

			const arr = state.params[group]
			const idx = arr.indexOf(value)
			if (idx >= 0) arr.splice(idx, 1)
			else arr.push(value)
		},
		openEdit: (state, action) => {
			const { cardId } = action.payload
			state.open = true
			state.cardId = cardId
			state.mode = 'edit'

			// ⚠️ ВАЖНО: НЕ ставим тут statusCard="Новый"
			// он придёт из setMetaFromCard(card) при useEffect

			// поля формы сбрасываем как у тебя
			state.nameClient = ''
			state.typeClient = 'Салон'
			state.managerId = null
			state.managerName = ''

			// meta тоже подхватим из setMetaFromCard
			state.createdAt = null
			state.createdBy = ''
			state.updatedAt = null
			state.updatedBy = ''

			// params/description тоже подхватим из card
			state.params = { Loymina: [], Milassa: [], Документы: [] }
			state.descriptionClient = ''
		},

		closeModal: state => {
			state.open = false
			Object.assign(state, emptyDraft)
		},

		setNameClient: (state, action) => {
			state.nameClient = action.payload
		},
		setTypeClient: (state, action) => {
			state.typeClient = action.payload
		},

		setManager: (state, action) => {
			state.managerId = action.payload?.id ?? null
			state.managerName = action.payload?.name ?? ''
		},

		// ✅ гидрация из карточки (с сервера)
		setMetaFromCard: (state, action) => {
			const card = action.payload

			// meta
			state.createdAt = card?.meta?.created_at ?? card?.created_at ?? null
			state.createdBy = card?.meta?.createdManager ?? card?.createdManager ?? ''
			state.updatedAt = card?.meta?.updated_at ?? card?.updated_at ?? null
			state.updatedBy = card?.meta?.updatedManager ?? card?.updatedManager ?? ''

			// ✅ статус (важно!)
			state.statusCard = card?.statusCard ?? 'Новый'

			// ✅ params (если у тебя приходят)
			state.params = card?.params ?? { Loymina: [], Milassa: [], Документы: [] }

			// ✅ описание
			state.descriptionClient =
				card?.DescriptionClient ?? card?.descriptionClient ?? ''
		},

		// ✅ обновление меты при сохранении (локально)
		setMetaOnSave: (state, action) => {
			const { nowIso, userName, mode } = action.payload || {}

			state.updatedAt = nowIso ?? state.updatedAt
			state.updatedBy = userName ?? state.updatedBy

			if (mode === 'create' && !state.createdAt) {
				state.createdAt = nowIso ?? state.createdAt
				state.createdBy = userName ?? state.createdBy
			}
		},
	},
})

export const {
	openCreate,
	openEdit,
	closeModal,
	setNameClient,
	setTypeClient,
	setManager,
	setStatusCard,
	setDescriptionClient,
	setMetaFromCard,
	setMetaOnSave,
	setParams,
	setStatusFromCard,
	toggleParam,
} = cardModalSlice.actions

export default cardModalSlice.reducer
