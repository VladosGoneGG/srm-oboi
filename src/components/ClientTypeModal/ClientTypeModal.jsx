import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import MediIcon from '../../assets/svg/in-med.svg?react'

const ClientTypeModal = ({
	options = [
		'Салон',
		'Дизайн студия',
		'Дизайнер',
		'Стр.компания',
		'Комплектатор',
	],
	value,
	onChange,
	label = 'Тип клиента',
	widthClass = 'w-[150px]',
	heightClass = 'h-[55px]',
}) => {
	const popoverId = useId()
	const rootRef = useRef(null)

	const [open, setOpen] = useState(false)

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
		onChange?.(v)
		setOpen(false)
	}

	const hasValue = (value ?? '').trim().length > 0
	// ✅ если открыто — скрываем выбранное значение
	const shownValue = !open && hasValue ? value : ''

	return (
		<div ref={rootRef} className={`relative ${widthClass}`}>
			<div className={open ? 'shadow-custom rounded-[5px]' : ''}>
				<motion.button
					type='button'
					onClick={() => setOpen(v => !v)}
					aria-expanded={open}
					aria-controls={popoverId}
					className={[
						'relative w-full',
						heightClass,
						'bg-white',
						'border-1 border-[#EDF2F6] hover:border-[#C9D1F2] hover:border-2',
						'px-[10px] pt-[10px] pb-[15px]',
						'text-left cursor-pointer outline-none',
						'rounded-[5px]',
						open
							? 'rounded-b-[0px] border-b-0 border-transparent hover:border-transparent'
							: '',
					].join(' ')}
				>
					<motion.span
						className={[
							'absolute text-[#7188F2] select-none pointer-events-none',
							'text-[8px]',
							open ? 'bg-transparent font-bold' : 'bg-white',
						].join(' ')}
						initial={false}
						animate={{
							top: open ? 8 : -7,
							scale: open ? 1.75 : 1,
						}}
						transition={{ duration: 0.16, ease: 'easeInOut' }}
						style={{ transformOrigin: 'left top' }}
					>
						{label}
					</motion.span>

					<div className='flex items-start justify-between gap-3'>
						<span className='text-[14px] leading-none text-[#343434] truncate'>
							{shownValue}
						</span>

						<motion.span
							className={[
								'inline-flex transition-colors duration-150',
								open ? 'text-[#7188F2]' : 'text-[#BEC5E8]',
							].join(' ')}
							animate={{ rotate: open ? 180 : 0 }}
							transition={{ duration: 0.16, ease: 'easeInOut' }}
						>
							<MediIcon />
						</motion.span>
					</div>
				</motion.button>

				<AnimatePresence>
					{open && (
						<motion.div
							id={popoverId}
							initial={{ opacity: 0, y: -6 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -6 }}
							transition={{ duration: 0.16, ease: 'easeInOut' }}
							className={[
								'absolute left-0 top-[100%] z-50 w-full overflow-hidden bg-white shadow-sides-bottom',
								'border-1 border-[#EDF2F6] border-t-0',
								'rounded-b-[5px] rounded-t-[0px]',
							].join(' ')}
						>
							<ul className='flex flex-col gap-[5px] p-[6px] pt-0'>
								{options.map(opt => (
									<li key={opt}>
										<button
											type='button'
											onClick={() => select(opt)}
											className='w-full h-[30px] items-center flex flex-row pl-[5px] text-[14px] text-[#343434] border border-[#EDF2F6] hover:bg-[#7188F2] hover:text-white transition-colors cursor-pointer'
										>
											{opt}
										</button>
									</li>
								))}
							</ul>
						</motion.div>
					)}
				</AnimatePresence>
			</div>
		</div>
	)
}

export default ClientTypeModal
