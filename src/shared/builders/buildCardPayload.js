import { stripUiIdFromArray } from '../utils/sanitize'

export const buildCardPayload = state => {
	const card = state.cardModal

	// drafts (в UI могут быть uiId — убираем)
	const addresses = stripUiIdFromArray(state.cardDraftAddresses?.items || [])
	const contacts = stripUiIdFromArray(state.cardDraftContacts?.items || [])
	const faces = stripUiIdFromArray(state.cardDraftFaces?.items || [])

	return {
		id: card.cardId ?? null,

		nameClient: card.nameClient ?? '',
		typeClient: card.typeClient ?? 'Салон',
		statusCard: card.statusCard ?? 'Новый',
		// менеджер / статус / описание / параметры (если у тебя уже есть в cardModal)
		typeManager: card.managerName ?? '',
		statusCard: card.statusCard ?? '',
		DescriptionClient: card.descriptionClient ?? '',

		// params как в твоём примере
		params: card.params ?? {},

		settings: {
			// ❗ ключи и поля — как в твоём JSON: adress / districs / discription / selectedType
			adress: addresses.map(a => ({
				city: a.city ?? '',
				districs: a.district ?? '',
				adress: a.address ?? '',
				location: a.location ?? '',
				discription: a.driveInfo ?? '',
				selectedType: a.placeType === 'warehouse' ? 'Склад' : 'Салон',
			})),

			// ❗ ключ urlica + поля nameUrlico/inn/tax
			urlica: faces.map(f => ({
				nameUrlico: f.name ?? '',
				inn: f.inn ?? '',
				tax: f.taxSystem ?? 'Без НДС',
			})),

			// ❗ contacts + поля FIO/position/tel/mail
			contacts: contacts.map(c => ({
				FIO: c.fio ?? '',
				position: c.position ?? '',
				tel: c.phone ?? '',
				mail: c.email ?? '',
			})),
		},

		// мета как в примере (без meta:{...})
		createdManager: card.createdBy ?? null,
		created_at: card.createdAt ?? null,
		updated_at: card.updatedAt ?? null,
	}
}
