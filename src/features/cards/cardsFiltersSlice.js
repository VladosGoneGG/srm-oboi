import { createSlice } from '@reduxjs/toolkit'

const initialState = {
	search: '',
	city: '',
	managerName: '',
	clientType: null,
	status: null,

	dateFrom: null,
	dateTo: null,

	sort: 'date_desc', // date_desc | date_asc | name_asc | name_desc
}

const cardsFiltersSlice = createSlice({
	name: 'cardsFilters',
	initialState,
	reducers: {
		setFilter(state, { payload }) {
			const { key, value } = payload
			state[key] = value
		},
		resetFilters: () => initialState,
	},
})

export const { setFilter, resetFilters } = cardsFiltersSlice.actions
export default cardsFiltersSlice.reducer
