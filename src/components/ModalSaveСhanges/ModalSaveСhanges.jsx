// components/ModalSaveСhanges/ModalSaveСhanges.jsx
import { useMemo } from 'react'
import { useDispatch, useSelector, useStore } from 'react-redux'
import SaveIcon from '../../assets/svg/save.svg?react'

import {
	closeModal,
	setMetaOnSave,
} from '../../features/cardModal/cardModalSlice'
import { useCuCardMutation } from '../../features/cards/cardApi'
import { buildCardPayload } from '../../shared/builders/buildCardPayload'

// ✅ сброс черновиков после успешного сохранения (чтобы UI снова читал сервер)
import { resetCard as resetAddressesDraftCard } from '../../features/cardDraft/addressesDraftSlice'
import { resetCard as resetContactsDraftCard } from '../../features/cardDraft/contactsDraftSlice'
import { resetCard as resetFacesDraftCard } from '../../features/cardDraft/facesDraftSlice'

const pad2 = n => String(n).padStart(2, '0')

const formatLocal = iso => {
	if (!iso) return ''
	const d = new Date(iso)
	if (Number.isNaN(d.getTime())) return ''
	return `${pad2(d.getDate())}.${pad2(d.getMonth() + 1)}.${d.getFullYear()} - ${pad2(
		d.getHours(),
	)}:${pad2(d.getMinutes())}`
}

const ModalSaveСhanges = () => {
	const dispatch = useDispatch()
	const store = useStore()

	const mode = useSelector(s => s.cardModal.mode)
	const cardId = useSelector(s => s.cardModal.cardId)

	const createdAt = useSelector(s => s.cardModal.createdAt)
	const createdBy = useSelector(s => s.cardModal.createdBy)
	const updatedAt = useSelector(s => s.cardModal.updatedAt)
	const updatedBy = useSelector(s => s.cardModal.updatedBy)

	const [cuCard, { isLoading, isError }] = useCuCardMutation()

	const currentUserName =
		useSelector(s => s.auth?.user?.name) ||
		useSelector(s => s.auth?.user?.login) ||
		useSelector(s => s.auth?.user?.firstName) ||
		useSelector(s => s.auth?.user?.fullName) ||
		'Текущий пользователь'

	const createdLine = useMemo(() => {
		const t = formatLocal(createdAt)
		const u = (createdBy || '').trim()
		if (!t && !u) return ''
		return `${t}${t && u ? ' - ' : ''}${u}`
	}, [createdAt, createdBy])

	const updatedLine = useMemo(() => {
		const t = formatLocal(updatedAt)
		const u = (updatedBy || currentUserName || '').trim()
		if (!t && !u) return ''
		return `${t}${t && u ? ' - ' : ''}${u}`
	}, [updatedAt, updatedBy, currentUserName])

	const onSave = async () => {
		const nowIso = new Date().toISOString()

		// ✅ 1) обновляем мету в UI
		dispatch(setMetaOnSave({ nowIso, userName: currentUserName, mode }))

		// ✅ 2) берём актуальный state БЕЗ подписки
		const fullState = store.getState()

		// ✅ 3) собираем payload
		const payload = buildCardPayload({
			...fullState,
			cardModal: {
				...fullState.cardModal,
				updatedAt: nowIso,
				updatedBy: currentUserName,
				createdAt:
					fullState.cardModal.createdAt ?? (mode === 'create' ? nowIso : null),
				createdBy:
					fullState.cardModal.createdBy ||
					(mode === 'create' ? currentUserName : ''),
			},
		})

		console.log('SAVE CARD PAYLOAD =>', payload)

		try {
			await cuCard(payload).unwrap()

			// ✅ 4) успех: чистим черновики этой карточки,
			// чтобы компоненты перестали показывать draft и начали показывать сервер
			if (cardId != null) {
				dispatch(resetAddressesDraftCard(cardId))
				dispatch(resetContactsDraftCard(cardId))
				dispatch(resetFacesDraftCard(cardId))
			}

			// ✅ 5) закрываем модалку
			dispatch(closeModal())
		} catch (e) {
			console.error('CUCard error =>', e)
		}
	}

	return (
		<div className='w-full h-[30px] pl-[2px] pr-[5px] flex flex-row justify-between items-center bg-[#EDF2F6]'>
			<button
				type='button'
				onClick={onSave}
				disabled={isLoading}
				className='w-[184px] h-[26px] pl-2.5 text-[12px] flex flex-row items-center justify-start rounded-[2px] gap-2.5 text-white bg-[#576BC7] cursor-pointer hover:bg-[#7188F2] active:bg-[#EDF2F6] active:text-[#576BC7] transition-colors ease-in-out disabled:opacity-60 disabled:cursor-not-allowed'
			>
				<SaveIcon />
				{isLoading ? 'Сохранение...' : 'Сохранить изменения'}
			</button>

			<div className='flex flex-col items-end text-[9px]'>
				<p className='text-[#343434]'>
					<span className=' text-[#BEC5E8]'>Обновлено:</span>
					{updatedLine ? ` ${updatedLine}` : ' —'}
				</p>
				<p className='text-[#343434]'>
					<span className=' text-[#BEC5E8]'>Создано:</span>
					{createdLine ? ` ${createdLine}` : ' —'}
				</p>

				{isError ? <p className='text-[#E7464F]'>Ошибка сохранения</p> : null}
			</div>
		</div>
	)
}

export default ModalSaveСhanges
