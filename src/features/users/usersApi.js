import { baseApi } from '../../shared/api/baseApi'

export const usersApi = baseApi.injectEndpoints({
	endpoints: builder => ({
		getUsers: builder.query({
			query: () => ({
				url: '/user/get',
				method: 'GET',
			}),
			transformResponse: r => (Array.isArray(r?.data) ? r.data : []),
		}),
	}),
	overrideExisting: false,
})

export const { useGetUsersQuery } = usersApi
