import { baseApi } from '../../shared/api/baseApi'
import { setCredentials } from './authSlice'

export const authApi = baseApi.injectEndpoints({
	endpoints: builder => ({
		login: builder.mutation({
			query: ({ login, password }) => ({
				url: '/auth/login',
				method: 'POST',
				body: { login, password },
			}),
			async onQueryStarted(arg, { dispatch, queryFulfilled }) {
				try {
					const { data } = await queryFulfilled
					// data: { success, token, user }
					dispatch(setCredentials({ token: data?.token, user: data?.user }))
				} catch {}
			},
		}),

		check: builder.query({
			query: () => ({ url: '/auth/check', method: 'GET' }),
			async onQueryStarted(arg, { dispatch, queryFulfilled, getState }) {
				try {
					const { data } = await queryFulfilled
					// data: { success, user }
					const token = getState().auth.token
					// токен уже есть в state/localStorage, тут обновляем user
					dispatch(setCredentials({ token, user: data?.user }))
				} catch {}
			},
		}),
	}),
})

export const { useLoginMutation, useCheckQuery } = authApi
