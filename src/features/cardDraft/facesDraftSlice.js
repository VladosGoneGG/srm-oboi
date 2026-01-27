import { createSlice } from '@reduxjs/toolkit'

const initialState = {
	byCardId: {}, // { [cardId]: Face[] }
}

const facesDraftSlice = createSlice({
	name: 'cardDraftFaces',
	initialState,
	reducers: {
		setItems: (state, action) => {
			const { cardId, items } = action.payload || {}
			if (!cardId) return
			state.byCardId[cardId] = items || []
		},

		upsertItem: (state, action) => {
			const { cardId, item } = action.payload || {}
			if (!cardId || !item) return

			const arr = state.byCardId[cardId] || []
			const idx = arr.findIndex(x => x.id === item.id)

			if (idx >= 0) arr[idx] = { ...arr[idx], ...item }
			else arr.push(item)

			state.byCardId[cardId] = arr
		},

		removeItem: (state, action) => {
			const { cardId, id } = action.payload || {}
			if (!cardId) return
			state.byCardId[cardId] = (state.byCardId[cardId] || []).filter(
				x => x.id !== id,
			)
		},

		resetCard: (state, action) => {
			const cardId = action.payload
			if (!cardId) return
			delete state.byCardId[cardId]
		},

		resetAll: () => initialState,
	},
})

export const { setItems, upsertItem, removeItem, resetCard, resetAll } =
	facesDraftSlice.actions

export default facesDraftSlice.reducer
