import { createSlice } from '@reduxjs/toolkit'

const initialState = {
	items: [],
}

const contactsDraftSlice = createSlice({
	name: 'contactsDraftSlice',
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
	contactsDraftSlice.actions
export default contactsDraftSlice.reducer
