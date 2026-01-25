import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'
import cardAddressesReducer from '../features/cardModal/addressesSlice'
import cardModalReducer from '../features/cardModal/cardModalSlice'
import cardContactsReducer from '../features/cardModal/contactsSlice'
import cardFacesReducer from '../features/cardModal/facesSlice'
import { baseApi } from '../shared/api/baseApi'
export const store = configureStore({
	reducer: {
		auth: authReducer,
		cardModal: cardModalReducer,
		cardAddresses: cardAddressesReducer,
		cardContacts: cardContactsReducer,
		cardFaces: cardFacesReducer,
		[baseApi.reducerPath]: baseApi.reducer,
	},
	middleware: getDefaultMiddleware =>
		getDefaultMiddleware().concat(baseApi.middleware),
})
