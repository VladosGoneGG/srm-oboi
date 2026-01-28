import { stripUiIdFromArray } from '../utils/sanitize'

export const buildCardPayload = state => {
	const card = state.cardModal
	const cardId = state.cardModal?.cardId ?? null

	// drafts (в UI могут быть uiId — убираем)
	const addresses = stripUiIdFromArray(
		(cardId ? state.cardDraftAddresses?.byCardId?.[cardId] : null) || [],
	)
	const contacts = stripUiIdFromArray(
		(cardId ? state.cardDraftContacts?.byCardId?.[cardId] : null) || [],
	)
	const faces = stripUiIdFromArray(
		(cardId ? state.cardDraftFaces?.byCardId?.[cardId] : null) || [],
	)

	// helpers
	const splitFio = fio => {
		const s = String(fio || '')
			.trim()
			.replace(/\s+/g, ' ')
		if (!s) return { firstName: '', lastName: '' }
		const parts = s.split(' ')
		return {
			firstName: parts[0] || '',
			lastName: parts.slice(1).join(' ') || '',
		}
	}

	const pick = (obj, keys, fallback = '') => {
		for (const k of keys) {
			const v = obj?.[k]
			if (v !== undefined && v !== null && String(v).trim() !== '') return v
		}
		return fallback
	}

	return {
		id: card.cardId ?? null,

		nameClient: card.nameClient ?? '',
		typeClient: card.typeClient ?? 'Салон',
		statusCard: card.statusCard ?? 'Новый',
		typeManager: card.managerName ?? '',
		managerName: card.managerName ?? '',
		managerId: card.managerId ?? null,
		DescriptionClient: card.descriptionClient ?? '',

		params: card.params ?? {},

		settings: {
			// ✅ users
			users: contacts.map(c => {
				const fio = pick(c, ['fio', 'FIO', 'name', 'fullName'], '')
				const { firstName, lastName } = splitFio(fio)

				return {
					role: pick(c, ['role'], 'ADMIN'),
					firstName: pick(c, ['firstName'], firstName),
					lastName: pick(c, ['lastName'], lastName),
					phone: pick(c, ['phone', 'tel'], ''),
					email: pick(c, ['email', 'mail'], ''),
				}
			}),

			// ✅ addresses (без склейки в comment)
			addresses: addresses.map(a => {
				const city = pick(a, ['city'], '')
				const district = pick(a, ['district'], '')
				const location = pick(a, ['location'], '')
				const street = pick(a, ['street'], pick(a, ['adress', 'address'], ''))
				const comment = pick(
					a,
					['comment'],
					pick(a, ['discription', 'driveInfo'], ''),
				)

				const placeType = pick(a, ['placeType'], 'salon')
				const building = placeType === 'warehouse' ? 'Склад' : 'Салон'

				return {
					city,
					street,
					building,
					comment,
					district,
					location,
				}
			}),

			// ✅ contragents
			contragents: faces.map(f => ({
				uid: pick(f, ['uid'], null),
				name: pick(f, ['name', 'nameUrlico'], ''),
				inn: pick(f, ['inn'], ''),
				kpp: pick(f, ['kpp'], ''),
			})),
		},

		createdManager: card.createdBy ?? null,
		created_at: card.createdAt ?? null,
		updated_at: card.updatedAt ?? null,
	}
}
