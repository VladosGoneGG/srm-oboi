import { Button } from '@heroui/react'
import { useDispatch } from 'react-redux'
import Cloude from '../../assets/svg/cloud.svg?react'

import { resetFilters } from '../../features/cards/cardsFiltersSlice'

const DropAndInp = () => {
	const dispatch = useDispatch()

	return (
		<div className='flex flex-col items-center pb-[2px]'>
			{/* Облако: НЕ ТРОГАЕМ */}
			<button
				type='button'
				className='
					w-[40px] h-[15px]
					flex items-center justify-center
					rounded-[5px]
					cursor-pointer
					bg-transparent
					transition-all duration-150 ease-in-out
					hover:bg-[#6A7FD4]
					hover:scale-[1.06]
					active:scale-[0.98]
				'
			>
				<Cloude className='text-white' />
			</button>

			{/* ✅ СБРОС ВСЕХ ФИЛЬТРОВ */}
			<Button
				type='button'
				onClick={() => dispatch(resetFilters())}
				className='
					w-[40px] h-[25px]
					bg-[#576BC7]
					text-white text-[10px]
					rounded-[6px]
					cursor-pointer
					transition-all duration-150 ease-in-out
					hover:bg-[#6A7FD4]
					hover:scale-[1.06]
					active:scale-[0.98]
					min-w-0 px-0
				'
			>
				Сброс
			</Button>
		</div>
	)
}

export default DropAndInp
