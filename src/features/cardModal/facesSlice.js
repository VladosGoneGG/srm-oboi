// features/cardModal/facesSlice.js
import { createSlice } from '@reduxjs/toolkit'

const initialState = { open: false }

const facesSlice = createSlice({
	name: 'cardFaces',
	initialState,
	reducers: {
		toggleOpen: s => {
			s.open = !s.open
		},
		close: s => {
			s.open = false
		},
	},
})

export const { toggleOpen, close } = facesSlice.actions
export default facesSlice.reducer
