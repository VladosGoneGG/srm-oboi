import { createSlice } from '@reduxjs/toolkit'
import { clearAuth, loadAuth, saveAuth } from './authStorage'

const initialState = loadAuth()

const authSlice = createSlice({
	name: 'auth',
	initialState,
	reducers: {
		setCredentials: (state, action) => {
			const { token, user } = action.payload || {}

			if (token !== undefined) state.token = token
			if (user !== undefined) state.user = user

			if (state.token) saveAuth({ token: state.token, user: state.user })
			else clearAuth()
		},
		logout: state => {
			state.token = null
			state.user = null
			clearAuth()
		},
	},
})

export const { setCredentials, logout } = authSlice.actions
export default authSlice.reducer
