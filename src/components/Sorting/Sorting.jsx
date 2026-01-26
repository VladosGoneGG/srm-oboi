import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Sortsvg from '../../assets/svg/sort.svg?react'

import { setFilter } from '../../features/cards/cardsFiltersSlice'

const Sorting = ({
	options = ['Последний контакт', 'Вход в ИС', 'Этап канбана'],
	placeholder = 'Сортировка',
}) => {
	const dispatch = useDispatch()

	const kanbanOrder = useSelector(s => s.cardsFilters.kanbanOrder) // 'asc' | 'desc'
	const sortBy = useSelector(s => s.cardsFilters.sortBy) || ''

	const popoverId = useId()
	const rootRef = useRef(null)

	const [open, setOpen] = useState(false)
	const [local, setLocal] = useState(String(sortBy).trim())

	useEffect(() => {
		setLocal(String(sortBy).trim())
	}, [sortBy])

	// клик вне — закрыть
	useEffect(() => {
		if (!open) return

		const onPointerDown = e => {
			if (!rootRef.current) return
			if (!rootRef.current.contains(e.target)) setOpen(false)
		}

		window.addEventListener('pointerdown', onPointerDown)
		return () => window.removeEventListener('pointerdown', onPointerDown)
	}, [open])

	const select = v => {
		const val = String(v ?? '').trim()
		setLocal(val)
		dispatch(setFilter({ key: 'sortBy', value: val }))
		setOpen(false)
	}

	const reset = () => {
		setLocal('')
		dispatch(setFilter({ key: 'sortBy', value: '' }))
		setOpen(false)
	}

	const toggleKanbanOrder = e => {
		e.preventDefault()
		e.stopPropagation()
		dispatch(
			setFilter({
				key: 'kanbanOrder',
				value: kanbanOrder === 'asc' ? 'desc' : 'asc',
			}),
		)
	}

	return (
		<div
			ref={rootRef}
			className='relative flex flex-col items-center justify-center '
		>
			<p className='text-[10px] text-white relative bottom-[3px] font-semibold'>
				Сортировка
			</p>

			{/* ✅ ВМЕСТО button -> div с теми же стилями (визуально не меняется) */}
			<div
				aria-expanded={open}
				aria-controls={popoverId}
				className='
					w-[150px] h-[25px]
					rounded-[5px] bg-white
					ring-1 ring-indigo-500/60
					hover:ring-indigo-500
					focus:outline-none
					cursor-pointer
					px-[10px]
				'
			>
				<div className='flex h-full items-center justify-between gap-2'>
					{/* ✅ Левая часть: открывает поповер */}
					<button
						type='button'
						onClick={() => setOpen(v => !v)}
						className='flex-1 min-w-0 h-full pb-[2px] text-left cursor-pointer'
					>
						<span
							className={`text-[11px] leading-none truncate ${
								local ? 'text-[#343434]' : 'text-[#BEC5E8]'
							}`}
						>
							{local || placeholder}
						</span>
					</button>

					{/* ✅ Правая часть: только переключает направление */}
					<button
						type='button'
						onClick={toggleKanbanOrder}
						className='grid h-[14px] w-[14px] place-items-center text-[#BEC5E8] cursor-pointer flex-none'
						aria-label='Переключить направление сортировки'
					>
						<motion.span
							className='grid h-[14px] w-[14px] place-items-center'
							style={{ willChange: 'transform' }}
							initial={false}
							animate={{
								rotate: kanbanOrder === 'asc' ? 0 : 180,
							}}
							transition={{ duration: 0.3, ease: 'easeInOut' }}
						>
							<Sortsvg className='h-[10px] w-[10px]' />
						</motion.span>
					</button>
				</div>
			</div>

			<AnimatePresence>
				{open && (
					<motion.div
						id={popoverId}
						initial={{ opacity: 0, y: -6, scale: 1 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: 0, scale: 1 }}
						transition={{ duration: 0.16 }}
						className='absolute left-0 top-[10px] z-50
							w-[155px]
							rounded-b-[10px] bg-[#576BC7]
							p-[5px]'
					>
						<div className='rounded-[5px] bg-white pb-[4px]'>
							<ul className='flex flex-col px-[5px]'>
								{options.map(opt => (
									<li key={opt}>
										<button
											type='button'
											onClick={() => select(opt)}
											className='
												w-full text-left
												px-[5px] py-[7px] text-[#343434]
												text-[10px] leading-none
												hover:bg-[#7188F2] hover:text-white cursor-pointer transition-all duration-150 ease-in-out
											'
										>
											{opt}
										</button>
									</li>
								))}

								<li className='mt-[4px] '>
									<button
										type='button'
										onClick={reset}
										className='
											w-full 
											bg-[#EDF0F6]
											py-[7px] text-[#343434]
											text-[10px] leading-none cursor-pointer hover:bg-black hover:text-white active:bg-[#EDF0F6] active:text-[#343434] transition-all duration-150 ease-in-out
										'
									>
										Сбросить
									</button>
								</li>
							</ul>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	)
}

export default Sorting
