import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

const TaxSelect = ({ label, value, options, onChange, rightIcon }) => {
	const [open, setOpen] = useState(false)
	const [focused, setFocused] = useState(false)
	const id = useId()

	const wrapRef = useRef(null)
	const btnRef = useRef(null)

	const [pos, setPos] = useState({
		left: 0,
		top: 0,
		width: 0,
	})

	const active = focused || open || (value ?? '').length > 0

	const updatePos = () => {
		const el = btnRef.current
		if (!el) return
		const r = el.getBoundingClientRect()
		setPos({
			left: r.left,
			top: r.bottom, // небольшой отступ как в твоих gap
			width: r.width,
		})
	}

	// закрытие по клику вне + esc
	useEffect(() => {
		const onDown = e => {
			if (!wrapRef.current) return
			if (!wrapRef.current.contains(e.target)) setOpen(false)
		}
		const onKey = e => {
			if (e.key === 'Escape') setOpen(false)
		}
		document.addEventListener('mousedown', onDown)
		window.addEventListener('keydown', onKey)
		return () => {
			document.removeEventListener('mousedown', onDown)
			window.removeEventListener('keydown', onKey)
		}
	}, [])

	// позиционирование дропдауна (портал)
	useLayoutEffect(() => {
		if (!open) return
		updatePos()

		const onScroll = () => updatePos()
		const onResize = () => updatePos()

		// ловим скролл во всех контейнерах
		window.addEventListener('scroll', onScroll, true)
		window.addEventListener('resize', onResize)

		return () => {
			window.removeEventListener('scroll', onScroll, true)
			window.removeEventListener('resize', onResize)
		}
	}, [open, value])

	return (
		<div ref={wrapRef} className='w-full relative'>
			<motion.span
				className={[
					'absolute left-[10px] px-[4px] select-none pointer-events-none z-10', // ✅ z-10
					active
						? 'bg-white text-[#7188F2] text-[8px]'
						: 'bg-transparent text-[#7188F2]/50 text-[12px]',
				].join(' ')}
				initial={false}
				animate={
					active
						? { top: 0, x: 6, y: -5, opacity: 1, scale: 1 }
						: { top: '50%', x: 0, y: '-50%', opacity: 1, scale: 1 }
				}
				transition={{ duration: 0.3, ease: 'easeInOut' }}
			>
				{label}
			</motion.span>

			{/* Поле */}
			<button
				ref={btnRef}
				id={id}
				type='button'
				onMouseDown={e => e.stopPropagation()}
				onClick={() => setOpen(v => !v)}
				onFocus={() => setFocused(true)}
				onBlur={() => setFocused(false)}
				className={[
					'w-full h-[35px] px-[10px] pr-[30px] rounded-[2px] outline-none text-left relative',
					'border border-[#EDF2F6] hover:border-[#7188F2] hover:border-2 bg-white text-black text-[12px] transition-colors ease-in-out cursor-pointer',
				].join(' ')}
			>
				<span className='block truncate'>{value}</span>

				{/* стрелка с поворотом */}
				<div className='absolute right-[10px] top-1/2 -translate-y-1/2 pointer-events-none'>
					<motion.span
						className='inline-flex'
						initial={false}
						animate={{
							rotate: open ? 180 : 0,
							color: open ? '#7188F2' : '#343434',
						}}
						transition={{ duration: 0.18, ease: 'easeInOut' }}
					>
						{rightIcon}
					</motion.span>
				</div>
			</button>

			{/* DROPDOWN В ПОРТАЛЕ (не режется overflow-hidden) */}
			{createPortal(
				<AnimatePresence>
					{open && (
						<motion.div
							initial={{ opacity: 0, y: -6 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -6 }}
							transition={{ duration: 0.16, ease: 'easeInOut' }}
							style={{
								position: 'fixed',
								left: pos.left,
								top: pos.top,
								width: pos.width,
								zIndex: 9999,
							}}
						>
							<div className='w-full bg-white border border-[#EDF2F6] rounded-[2px] overflow-hidden shadow-custom'>
								{options.map(opt => {
									const isActive = opt === value
									return (
										<button
											key={opt}
											type='button'
											onMouseDown={e => e.preventDefault()} // чтобы не дергать фокус/лейбл
											onClick={() => {
												onChange(opt)
												setOpen(false)
											}}
											className={[
												'w-full h-[45px] px-[16px]  flex items-center text-[18px] text-left',
												'transition-colors ease-in-out cursor-pointer',
												isActive
													? 'bg-[#EDF2F6] text-black '
													: 'bg-white text-black hover:bg-[#EDF2F6] hover:text-black',
											].join(' ')}
										>
											<span className='truncate'>{opt}</span>
										</button>
									)
								})}
							</div>
						</motion.div>
					)}
				</AnimatePresence>,
				document.body,
			)}
		</div>
	)
}

export default TaxSelect
