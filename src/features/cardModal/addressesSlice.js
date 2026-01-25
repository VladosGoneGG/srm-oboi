import { createSlice } from '@reduxjs/toolkit'

const makeEmptyForm = () => ({
	city: '',
	district: '',
	address: '',
	location: '',
	driveInfo: '',
	inMoscowRegion: false,
})

const initialState = {
	open: false,
	adding: false,
	editingId: null,
	placeType: 'salon',
	form: makeEmptyForm(),
}

const addressesSlice = createSlice({
	name: 'cardAddresses',
	initialState,
	reducers: {
		toggleOpen: state => {
			state.open = !state.open
			if (!state.open) {
				state.adding = false
				state.editingId = null
				state.placeType = 'salon'
				state.form = makeEmptyForm()
			}
		},

		startAdd: state => {
			state.adding = true
			state.editingId = null
			state.placeType = 'salon'
			state.form = makeEmptyForm()
		},

		// ✅ редактирование: передаём сюда уже готовый item из UI (из card)
		startEdit: (state, action) => {
			const it = action.payload
			if (!it?.id) return

			state.adding = true
			state.editingId = it.id
			state.placeType = it.placeType ?? 'salon'
			state.form = {
				city: it.city ?? '',
				district: it.district ?? '',
				address: it.address ?? '',
				location: it.location ?? '',
				driveInfo: it.driveInfo ?? '',
				inMoscowRegion: Boolean(it.inMoscowRegion),
			}
		},

		cancelForm: state => {
			state.adding = false
			state.editingId = null
			state.placeType = 'salon'
			state.form = makeEmptyForm()
		},

		setPlaceType: (state, action) => {
			state.placeType = action.payload
		},

		setField: (state, action) => {
			const { key, value } = action.payload
			state.form[key] = value
		},

		toggleMoscowRegion: state => {
			state.form.inMoscowRegion = !state.form.inMoscowRegion
		},

		// ⚠️ пока просто закрываем форму (сохранение в бэк/RTKQ сделаем позже)
		saveForm: state => {
			state.adding = false
			state.editingId = null
			state.placeType = 'salon'
			state.form = makeEmptyForm()
		},
	},
})

export const {
	toggleOpen,
	startAdd,
	startEdit,
	cancelForm,
	setPlaceType,
	setField,
	toggleMoscowRegion,
	saveForm,
} = addressesSlice.actions

export default addressesSlice.reducer
