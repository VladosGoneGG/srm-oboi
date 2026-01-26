import { createSlice } from '@reduxjs/toolkit'

const initialState = {
	items: [],
}

const facesDraftSlice = createSlice({
	name: 'facesDraftSlice',
	initialState,
	reducers: {
		setItems: (state, action) => {
			state.items = action.payload || []
		},
		upsertItem: (state, action) => {
			const it = action.payload
			const idx = state.items.findIndex(x => x.id === it.id)
			if (idx >= 0) state.items[idx] = { ...state.items[idx], ...it }
			else state.items.push(it)
		},
		removeItem: (state, action) => {
			state.items = state.items.filter(x => x.id !== action.payload)
		},
		reset: () => initialState,
	},
})

export const { setItems, upsertItem, removeItem, reset } =
	facesDraftSlice.actions
export default facesDraftSlice.reducer
