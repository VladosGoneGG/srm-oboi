// utils/sanitize.js
export const stripUiId = item => {
	if (!item) return item

	const { uiId, ...rest } = item
	return rest
}

export const stripUiIdFromArray = arr =>
	Array.isArray(arr) ? arr.map(stripUiId) : []
