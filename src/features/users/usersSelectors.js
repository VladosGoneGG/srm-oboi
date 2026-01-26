import { createSelector } from '@reduxjs/toolkit'
import { usersApi } from './usersApi'

const EMPTY_ARR = []

export const selectGetUsersResult = usersApi.endpoints.getUsers.select()

export const selectAllUsers = createSelector(
	selectGetUsersResult,
	res => res?.data ?? EMPTY_ARR,
)

// ✅ string[]: ["admin admin", "Никита Михневич"]
export const selectManagerOptions = createSelector(selectAllUsers, users => {
	const set = new Set()

	for (const u of users) {
		const first = String(u?.first_name ?? '').trim()
		const last = String(u?.last_name ?? '').trim()
		const full = `${first} ${last}`.trim()
		if (full) set.add(full)
	}

	return Array.from(set).sort((a, b) => a.localeCompare(b))
})
