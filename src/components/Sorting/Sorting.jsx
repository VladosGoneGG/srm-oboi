import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import Sortsvg from '../../assets/svg/sort.svg?react'

const Sorting = ({
	options = ['Последний контакт', 'Вход в ИС', 'Этап канбана'],
	value,
	onChange,
	onReset,
	placeholder = 'Сортировка',
}) => {
	const popoverId = useId()
	const rootRef = useRef(null)

	const [open, setOpen] = useState(false)
	const [local, setLocal] = useState(value ?? '')

	useEffect(() => {
		if (value === undefined) return
		setLocal(value ?? '')
	}, [value])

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
		setLocal(v)
		onChange?.(v)
		setOpen(false)
	}

	const reset = () => {
		setLocal('')
		onReset?.()
		onChange?.('')
		setOpen(false)
	}

	return (
		<div
			ref={rootRef}
			className='relative flex flex-col items-center justify-center '
		>
			<p className='text-[10px] text-white relative bottom-[3px] font-semibold'>
				Сортировка
			</p>
			{/* Закрытое состояние — ОДНА СТРОКА */}
			<button
				type='button'
				onClick={() => setOpen(v => !v)}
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
					<span
						className={`text-[11px] leading-none truncate ${
							local ? 'text-[#343434]' : 'text-[#BEC5E8]'
						}`}
					>
						{local || placeholder}
					</span>

					<span className='grid h-[14px] w-[14px] place-items-center text-[#BEC5E8]'>
						<Sortsvg />
					</span>
				</div>
			</button>

			{/* Поповер */}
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

								{/* Сброс */}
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
