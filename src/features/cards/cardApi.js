import { baseApi } from '../../shared/api/baseApi'

export const cardApi = baseApi.injectEndpoints({
	endpoints: builder => ({
		getAllCards: builder.query({
			query: () => ({
				url: '/card/getAllCard',
				method: 'GET',
			}),

			// 🔥 ВАЖНО: приводим ответ к массиву
			transformResponse: response => {
				if (Array.isArray(response)) return response
				if (Array.isArray(response?.data)) return response.data
				if (Array.isArray(response?.cards)) return response.cards
				return []
			},

			providesTags: result =>
				result
					? [
							{ type: 'Card', id: 'LIST' },
							...result.map(card => ({ type: 'Card', id: card.id })),
						]
					: [{ type: 'Card', id: 'LIST' }],
		}),
	}),
})

export const { useGetAllCardsQuery } = cardApi
