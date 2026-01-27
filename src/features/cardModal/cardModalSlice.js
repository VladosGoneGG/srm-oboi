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

			state.statusCard = 'Новый'

			state.createdAt = null
			state.createdBy = ''
			state.updatedAt = null
			state.updatedBy = ''

			state.params = { Loymina: [], Milassa: [], Документы: [] }
			state.descriptionClient = ''
		},
		setDescriptionClient: (state, action) => {
			state.descriptionClient = action.payload ?? ''
		},
		setParams: (state, action) => {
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
			state.statusCard =
				card?.statusCard ??
				card?.meta?.statusCard ??
				state.statusCard ??
				'Новый'
		},

		toggleParam: (state, action) => {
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

			state.nameClient = ''
			state.typeClient = 'Салон'
			state.managerId = null
			state.managerName = ''

			state.createdAt = null
			state.createdBy = ''
			state.updatedAt = null
			state.updatedBy = ''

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
			const card = action.payload || {}

			const pickStr = (...vals) => {
				for (const v of vals) {
					const s = String(v ?? '').trim()
					if (s) return s
				}
				return ''
			}

			const pickIso = (...vals) => {
				for (const v of vals) {
					const s = String(v ?? '').trim()
					if (s) return s
				}
				return null
			}

			// ✅ meta даты: берём что реально есть
			const nextCreatedAt = pickIso(card?.meta?.created_at, card?.created_at)
			const nextUpdatedAt = pickIso(card?.meta?.updated_at, card?.updated_at)

			// ✅ meta пользователи: берём только если пришли (иначе НЕ затираем)
			const nextCreatedBy = pickStr(
				card?.meta?.createdManager,
				card?.createdManager,
				card?.meta?.createdBy,
				card?.createdBy,
				card?.meta?.created_by,
				card?.created_by,
			)

			const nextUpdatedBy = pickStr(
				card?.meta?.updatedManager,
				card?.updatedManager,
				card?.meta?.updatedBy,
				card?.updatedBy,
				card?.meta?.updated_by,
				card?.updated_by,
			)

			// createdAt / createdBy
			if (nextCreatedAt) state.createdAt = nextCreatedAt
			if (nextCreatedBy) state.createdBy = nextCreatedBy

			// updatedAt
			if (nextUpdatedAt) state.updatedAt = nextUpdatedAt

			// ✅ ВАЖНО: updatedBy не затираем пустотой, если сервер не прислал
			if (nextUpdatedBy) state.updatedBy = nextUpdatedBy

			// ✅ статус
			state.statusCard = card?.statusCard ?? 'Новый'

			// ✅ params
			state.params = card?.params ?? { Loymina: [], Milassa: [], Документы: [] }

			// ✅ описание
			state.descriptionClient =
				card?.DescriptionClient ?? card?.descriptionClient ?? ''

			// ✅ менеджер из карточки (typeManager) — это назначенный менеджер, НЕ updatedBy
			const mgrName = String(card?.typeManager ?? '').trim()
			state.managerName = mgrName
			state.managerId = mgrName ? `name:${mgrName.toLowerCase()}` : null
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
