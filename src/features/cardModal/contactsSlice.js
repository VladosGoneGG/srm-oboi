// features/cardModal/contactsSlice.js
import { createSlice } from '@reduxjs/toolkit'

const initialState = { open: false }

const contactsSlice = createSlice({
	name: 'cardContacts',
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

export const { toggleOpen, close } = contactsSlice.actions
export default contactsSlice.reducer
