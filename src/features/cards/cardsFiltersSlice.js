import { createSlice } from '@reduxjs/toolkit'

const initialState = {
	search: '',
	city: '',
	managerId: null,
	managerName: '',
	clientType: null,
	statuses: [],

	geoTab: 'city', // 'city' | 'district'
	cities: [], // string[]
	districts: [], // string[]

	dateFrom: '',
	dateTo: '',
	sortBy: '',
	kanbanOrder: 'asc',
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
