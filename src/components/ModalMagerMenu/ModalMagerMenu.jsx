import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import MediIcon from '../../assets/svg/in-med.svg?react'

const ModalMagerMenu = ({
	options = ['Грехов Сергей', 'Михневич Никита', 'Музеев Ильнур'],
	value,
	onChange,
	label = 'Менеджер',
	widthClass = 'w-[150px]',
	heightClass = 'h-[55px]',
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

	const hasValue = Boolean(local)

	const select = v => {
		setLocal(v)
		onChange?.(v)
		setOpen(false)
	}

	const reset = () => {
		setLocal('')
		onChange?.('')
		setOpen(false)
	}

	// ✅ логика лейбла:
	// - open: "Менеджер" внутри поля
	// - no value: "Менеджер" внутри поля
	// - value + closed: "Менеджер" уходит в бордер (8px)
	const labelMode = open || !hasValue ? 'inside' : 'border'

	return (
		<div ref={rootRef} className={`relative ${widthClass}`}>
			<div className={open ? 'shadow-custom rounded-[5px]' : ''}>
				{/* Поле */}
				<motion.button
					type='button'
					onClick={() => setOpen(v => !v)}
					aria-expanded={open}
					aria-controls={popoverId}
					className={[
						'relative w-full flex items-center',
						heightClass,
						'bg-white',
						'text-left cursor-pointer outline-none',
						'rounded-[2px]',
						'transition-colors duration-150',
						open
							? 'rounded-b-[0px] border-b-0 border-transparent shadow-custom'
							: 'border-2 border-[#EDF2F6] hover:border-[#C9D1F2]', // ✅ бордер всегда, ховер только цвет
					].join(' ')}
				>
					{/* ✅ "Менеджер" как один motion-лейбл: внутри -> в бордер */}
					<motion.span
						className={[
							'absolute left-[5px] pb-[5px] px-[4px] select-none pointer-events-none',
							open ? 'text-[#7188F2]' : 'text-[#7188F2]',
							labelMode === 'border'
								? 'bg-white text-[8px]'
								: 'bg-transparent text-[8px] font-bold',
						].join(' ')}
						initial={false}
						animate={
							labelMode === 'border'
								? {
										top: -6,
										opacity: 1,
										scale: 1, // 8px
										y: 0,
									}
								: {
										top: '50%',
										opacity: 1,
										scale: 1.75, // 8px * 1.75 ≈ 14px
										y: '-50%',
									}
						}
						transition={{ duration: 0.16, ease: 'easeInOut' }}
						style={{ transformOrigin: 'left top' }}
					>
						{label}
					</motion.span>

					<div className='w-full px-[10px]  flex items-start justify-between gap-3'>
						{/* ✅ значение показываем только когда закрыто */}
						<span
							className={[
								'text-[14px] leading-none truncate transition-colors duration-150',
								open ? 'text-[#6B74A6]' : 'text-[#343434]',
							].join(' ')}
							style={{ visibility: !open && hasValue ? 'visible' : 'hidden' }}
						>
							{local}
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

				{/* Список */}
				<AnimatePresence>
					{open && (
						<motion.div
							id={popoverId}
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							transition={{ duration: 0.16, ease: 'easeInOut' }}
							className='
								absolute left-0 top-[100%] z-50 w-full bg-white overflow-hidden
								border-1 border-[#EDF2F6] border-t-0 shadow-sides-bottom
								rounded-b-[5px]
							'
						>
							<ul className='flex flex-col gap-[5px] p-[6px] pt-0'>
								{options.map(opt => (
									<li key={opt}>
										<button
											type='button'
											onClick={() => select(opt)}
											className='
												w-full h-[30px]
												flex items-center pl-[6px]
												text-[14px] text-[#343434]
												border border-[#EDF2F6]
												hover:bg-[#7188F2] hover:text-white
												transition-colors cursor-pointer
											'
										>
											{opt}
										</button>
									</li>
								))}
							</ul>

							<div className='px-[6px] pb-[6px]'>
								<button
									type='button'
									onClick={reset}
									className='
										w-full h-[28px]
										bg-[#EDF2F6]
										text-[12px] text-[#343434]
										hover:bg-[#7188F2] hover:text-white
										transition-colors cursor-pointer
									'
								>
									Сбросить
								</button>
							</div>
						</motion.div>
					)}
				</AnimatePresence>
			</div>
		</div>
	)
}

export default ModalMagerMenu
