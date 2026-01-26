// components/ModalSaveСhanges/ModalSaveСhanges.jsx
import { useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import SaveIcon from '../../assets/svg/save.svg?react'

import { setMetaOnSave } from '../../features/cardModal/cardModalSlice'
import { buildCardPayload } from '../../shared/builders/buildCardPayload' // если у тебя в другом месте — поправь импорт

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

	const state = useSelector(s => s)

	const mode = useSelector(s => s.cardModal.mode)
	const createdAt = useSelector(s => s.cardModal.createdAt)
	const createdBy = useSelector(s => s.cardModal.createdBy)
	const updatedAt = useSelector(s => s.cardModal.updatedAt)
	const updatedBy = useSelector(s => s.cardModal.updatedBy)

	// ✅ текущий пользователь (подстрой под свой authSlice)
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
		const u = (updatedBy || '').trim()
		if (!t && !u) return ''
		return `${t}${t && u ? ' - ' : ''}${u}`
	}, [updatedAt, updatedBy])

	const onSave = () => {
		const nowIso = new Date().toISOString()

		// ✅ 1) обновляем мету в UI (updated + возможно created)
		dispatch(setMetaOnSave({ nowIso, userName: currentUserName, mode }))

		// ✅ 2) собираем payload из всего стора (header + draft секции)
		const payload = buildCardPayload({
			...state,
			cardModal: {
				...state.cardModal,
				// важно: в payload хотим актуальные даты/юзера на момент нажатия
				updatedAt: nowIso,
				updatedBy: currentUserName,
				createdAt:
					state.cardModal.createdAt ?? (mode === 'create' ? nowIso : null),
				createdBy:
					state.cardModal.createdBy ||
					(mode === 'create' ? currentUserName : ''),
			},
		})

		console.log('SAVE CARD PAYLOAD =>', payload)
	}

	return (
		<div className='w-full h-[30px] pl-[2px] pr-[5px] flex flex-row justify-between items-center bg-[#EDF2F6]'>
			<button
				type='button'
				onClick={onSave}
				className='w-[184px] h-[26px] pl-2.5 text-[12px] flex flex-row items-center justify-start rounded-[2px] gap-2.5 text-white bg-[#576BC7] cursor-pointer hover:bg-[#7188F2] active:bg-[#EDF2F6] active:text-[#576BC7] transition-colors ease-in-out'
			>
				<SaveIcon />
				Сохранить изменения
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
			</div>
		</div>
	)
}

export default ModalSaveСhanges
