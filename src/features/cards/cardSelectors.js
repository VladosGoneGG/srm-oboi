import { createSelector } from '@reduxjs/toolkit'
import { cardApi } from './cardApi'

const EMPTY_ARR = []

// query без аргументов
export const selectGetAllCardsResult =
	cardApi.endpoints.getAllCards.select(undefined)

// ✅ только data (стабильная ссылка, без нового [] каждый раз)
export const selectAllCards = createSelector(
	selectGetAllCardsResult,
	res => res?.data ?? EMPTY_ARR,
)

export const selectCardsMeta = createSelector(selectGetAllCardsResult, res => ({
	isLoading: !!res?.isLoading,
	isFetching: !!res?.isFetching,
	isSuccess: !!res?.isSuccess,
	isError: !!res?.isError,
	error: res?.error ?? null,
}))

// ✅ factory selector по id (с нормализацией id)
export const makeSelectCardById = id =>
	createSelector(selectAllCards, cards => {
		if (id == null) return null
		const normId = typeof id === 'string' ? Number(id) : id
		return cards.find(c => c.id === normId) ?? null
	})
