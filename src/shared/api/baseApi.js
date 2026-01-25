import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { logout } from '../../features/auth/authSlice'

const rawBaseQuery = fetchBaseQuery({
	baseUrl: 'http://194.190.8.226:3080/api',
	prepareHeaders: (headers, { getState }) => {
		const token = getState().auth?.token
		if (token) headers.set('authorization', `Bearer ${token}`)
		return headers
	},
})

const baseQueryWith401 = async (args, api, extraOptions) => {
	const result = await rawBaseQuery(args, api, extraOptions)
	if (result?.error?.status === 401) api.dispatch(logout())
	return result
}

export const baseApi = createApi({
	reducerPath: 'api',
	baseQuery: baseQueryWith401,
	tagTypes: ['Card', 'Auth'],
	endpoints: () => ({}),
})
