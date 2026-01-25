import { createSelector } from '@reduxjs/toolkit'

export const selectAddressesState = s => s.cardAddresses

export const selectAddressesUi = createSelector([selectAddressesState], st => ({
	open: st.open,
	adding: st.adding,
	editingId: st.editingId,
	placeType: st.placeType,
	form: st.form,
	items: st.items,
}))
