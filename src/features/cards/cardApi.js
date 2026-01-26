import { baseApi } from '../../shared/api/baseApi'

export const cardApi = baseApi.injectEndpoints({
	endpoints: builder => ({
		getAllCards: builder.query({
			query: () => ({
				url: '/card/getAllCard',
				method: 'GET',
			}),

			// 🔥 приводим ответ к массиву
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

		// ✅ СОХРАНЕНИЕ (Create/Update)
		cuCard: builder.mutation({
			query: body => ({
				url: '/card/CUCard',
				method: 'POST',
				body,
			}),

			// ✅ после сохранения обновляем список
			invalidatesTags: (result, error, arg) => {
				const id = arg?.id ?? arg?.cardId ?? null
				return id
					? [
							{ type: 'Card', id },
							{ type: 'Card', id: 'LIST' },
						]
					: [{ type: 'Card', id: 'LIST' }]
			},
		}),
	}),
	overrideExisting: false,
})

export const { useGetAllCardsQuery, useCuCardMutation } = cardApi
