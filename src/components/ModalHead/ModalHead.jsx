import { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import ClientMangerModal from '../ClientMangerModal/ClientMangerModal'
import ClientTypeModal from '../ClientTypeModal/ClientTypeModal'
import PaidBillBox from '../PaidBillBox/PaidBillBox'

import {
	setMetaFromCard,
	setNameClient,
	setTypeClient,
} from '../../features/cardModal/cardModalSlice'
import { makeSelectCardById } from '../../features/cards/cardSelectors'

const ModalHead = () => {
	const dispatch = useDispatch()

	// ✅ какая карточка открыта в модалке
	const cardId = useSelector(s => s.cardModal.cardId)

	// ✅ достаём именно ОДНУ карточку из RTKQ cache
	const selectCard = useMemo(
		() => (cardId != null ? makeSelectCardById(cardId) : null),
		[cardId],
	)
	const card = useSelector(state => (selectCard ? selectCard(state) : null))

	// ✅ кладём данные карточки в cardModalSlice (один раз при смене card)
	useEffect(() => {
		if (!card) return

		dispatch(setNameClient(card.nameClient ?? ''))
		dispatch(setTypeClient(card.typeClient ?? '')) // null -> ''
		dispatch(setMetaFromCard(card)) // ✅ created/updated
	}, [card?.id, dispatch])

	const name = useSelector(s => s.cardModal.nameClient)
	const type = useSelector(s => s.cardModal.typeClient)

	return (
		<div className='w-full flex flex-row gap-[5px]'>
			<div className='flex justify-start items-center bg-white w-[830px] h-[70px] rounded-[5px] px-2.5'>
				<div className='flex flex-row gap-[5px] items-center'>
					{/* Название */}
					<div className='relative w-[350px] h-[53px]'>
						<input
							value={name}
							onChange={e => dispatch(setNameClient(e.target.value))}
							className={[
								'border-1 border-[#EDF2F6] hover:border-[#C9D1F2] hover:border-2 w-[350px] h-[53px] rounded-[2px] transition-colors font-family-noto font-semibold',
								'focus:border-[#C9D1F2]',
								'outline-none focus:outline-none focus:ring-0',
								'px-[10px] py-[10px]',
								'peer',
							].join(' ')}
							placeholder=' '
						/>

						<span
							className={[
								'absolute left-[12px] px-[6px] bg-white select-none pointer-events-none',
								'transition-all duration-150 ease-in-out',

								// 🔹 базовое состояние — внутри инпута
								'top-1/2 -translate-y-1/2 text-[14px] text-[#7188F2]/50',

								// 🔹 фокус
								'peer-focus:top-[-5px]',
								'peer-focus:translate-y-0',
								'peer-focus:text-[8px]',
								'peer-focus:text-[#7188F2]',

								// 🔹 ЕСТЬ ТЕКСТ (и без фокуса тоже!)
								'peer-not-placeholder-shown:top-[-5px]',
								'peer-not-placeholder-shown:translate-y-0',
								'peer-not-placeholder-shown:text-[8px]',
								'peer-not-placeholder-shown:text-[#7188F2]',
							].join(' ')}
						>
							Название
						</span>
					</div>

					{/* Тип клиента */}
					<ClientTypeModal
						value={type}
						onChange={val => dispatch(setTypeClient(val))}
						widthClass='w-[150px]'
						heightClass='h-[53px]'
					/>

					<PaidBillBox
						headerBgClass='bg-[#81E170]'
						sum='- ₽'
						title='Обои 20%'
					/>
					<PaidBillBox
						headerBgClass='bg-[#D4E64E]'
						sum=' - ₽'
						title='Краски 30%'
					/>
					<PaidBillBox
						widthClass='w-[140px]'
						headerBgClass='bg-[#BEC5E8]'
						sum='- ₽'
						date='00.00.0000'
						title='Оплаченный счет'
					/>
				</div>
			</div>

			<div className='bg-white w-[254px] h-[70px] rounded-[5px]'>
				<ClientMangerModal />
			</div>
		</div>
	)
}

export default ModalHead
