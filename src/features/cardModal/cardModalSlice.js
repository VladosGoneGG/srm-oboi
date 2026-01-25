import { createSlice } from '@reduxjs/toolkit'

const emptyDraft = {
	cardId: null,
	mode: 'create',
	nameClient: '',
	typeClient: 'Салон',

	managerId: null,
	managerName: '',
}

const cardModalSlice = createSlice({
	name: 'cardModal',
	initialState: {
		open: false,
		...emptyDraft,
		_hydrateKey: null, // ✅ добавили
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
			state._hydrateKey = null
		},

		openEdit: (state, action) => {
			const { cardId } = action.payload
			state.open = true
			state.cardId = cardId
			state.mode = 'edit'

			// ✅ значения будут гидратиться отдельным экшеном
			state.nameClient = ''
			state.typeClient = 'Салон'
			state.managerId = null
			state.managerName = ''
			state._hydrateKey = null
		},

		// ✅ НОВОЕ: гидрация полей модалки из RTKQ карточки
		hydrateFromCard: (state, action) => {
			const { card, hydrateKey } = action.payload || {}
			if (state._hydrateKey === hydrateKey) return
			state._hydrateKey = hydrateKey

			state.nameClient = card?.nameClient ?? ''
			state.typeClient = card?.typeClient ?? 'Салон'

			// если позже появится менеджер в card — тут просто подставишь поля
			state.managerId = card?.managerId ?? null
			state.managerName = card?.managerName ?? ''
		},

		closeModal: state => {
			state.open = false
			state.cardId = emptyDraft.cardId
			state.mode = emptyDraft.mode
			state.nameClient = emptyDraft.nameClient
			state.typeClient = emptyDraft.typeClient
			state.managerId = emptyDraft.managerId
			state.managerName = emptyDraft.managerName
			state._hydrateKey = null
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
	},
})

export const {
	openCreate,
	openEdit,
	closeModal,
	setNameClient,
	setTypeClient,
	setManager,
} = cardModalSlice.actions

export default cardModalSlice.reducer
