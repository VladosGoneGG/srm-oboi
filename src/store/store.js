import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'
import cardDraftAddresses from '../features/cardDraft/addressesDraftSlice'
import cardDraftContacts from '../features/cardDraft/contactsDraftSlice'
import cardDraftFaces from '../features/cardDraft/facesDraftSlice'
import cardAddressesReducer from '../features/cardModal/addressesSlice'
import cardModalReducer from '../features/cardModal/cardModalSlice'
import cardContactsReducer from '../features/cardModal/contactsSlice'
import cardFacesReducer from '../features/cardModal/facesSlice'
import cardsFiltersReducer from '../features/cards/cardsFiltersSlice'
import { baseApi } from '../shared/api/baseApi'

export const store = configureStore({
	reducer: {
		auth: authReducer,
		cardModal: cardModalReducer,
		cardAddresses: cardAddressesReducer,
		cardContacts: cardContactsReducer,
		cardFaces: cardFacesReducer,
		cardDraftAddresses: cardDraftAddresses,
		cardDraftContacts: cardDraftContacts,
		cardDraftFaces: cardDraftFaces,
		cardsFilters: cardsFiltersReducer,
		[baseApi.reducerPath]: baseApi.reducer,
	},
	middleware: getDefaultMiddleware =>
		getDefaultMiddleware().concat(baseApi.middleware),
})
