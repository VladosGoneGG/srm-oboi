import { useState } from 'react'
import ClientMangerModal from '../ClientMangerModal/ClientMangerModal'
import ClientTypeModal from '../ClientTypeModal/ClientTypeModal'
import PaidBillBox from '../PaidBillBox/PaidBillBox'

const ModalHead = () => {
	const [type, setType] = useState('Салон')
	const [name, setName] = useState('')

	const hasValue = name.trim().length > 0

	return (
		<div className='w-full flex flex-row gap-[5px]'>
			<div className='flex justify-start items-center bg-white w-[830px] h-[70px] rounded-[5px] px-2.5'>
				<div className='flex flex-row gap-[5px] items-center'>
					{/* Название (floating label как у "Тип клиента") */}
					<div className='relative w-[350px] h-[53px]'>
						<input
							value={name}
							onChange={e => setName(e.target.value)}
							className={[
								// твои стили
								'border-1 border-[#EDF2F6] hover:border-[#C9D1F2] hover:border-2 w-[350px] h-[53px] rounded-[2px] transition-colors',
								'focus:border-[#C9D1F2]',
								// чтобы не было черной обводки
								'outline-none focus:outline-none focus:ring-0',
								// чтобы текст не налезал на лейбл сверху
								'px-[10px] py-[10px]',
								// делаем "peer" для анимации лейбла
								'peer',
							].join(' ')}
							placeholder='' // важно: плейсхолдер убираем, роль "Название" берет лейбл
						/>

						<span
							className={[
								// базово как у Тип клиента: сверху на бордере и с белым фоном
								'absolute left-[12px] px-[6px] bg-white text-[#7188F2] select-none pointer-events-none',
								'transition-all duration-150 ease-in-out',
								// состояние "внутри" (как placeholder)
								'top-1/2 -translate-y-1/2 text-[14px]',
								// при фокусе — вверх и меньше
								'peer-focus:top-[-5px] peer-focus:translate-y-0 peer-focus:text-[8px]',
								// если есть значение — держим наверху
								hasValue ? 'top-[-8px] translate-y-0 text-[12px]' : '',
							].join(' ')}
						>
							Название
						</span>
					</div>

					{/* Тип клиента */}
					<ClientTypeModal
						value={type}
						onChange={setType}
						widthClass='w-[150px]'
						heightClass='h-[53px]'
					/>
					<PaidBillBox
						headerBgClass='bg-[#81E170]'
						sum='105 600 ₽'
						title='Обои 20%'
					/>
					<PaidBillBox
						headerBgClass='bg-[#D4E64E]'
						sum='110 900 ₽'
						title='Краски 30%'
					/>
					<PaidBillBox
						widthClass='w-[140px]'
						headerBgClass='bg-[#BEC5E8]'
						sum='110 900 ₽'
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
