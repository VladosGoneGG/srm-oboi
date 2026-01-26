import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import MediIcon from '../../assets/svg/in-med.svg?react'

const ModalMagerMenu = ({
	options = [],
	valueId = null,
	valueName = '',
	onChange,
	label = 'Менеджер',
	widthClass = 'w-[150px]',
	heightClass = 'h-[55px]',
}) => {
	const popoverId = useId()
	const rootRef = useRef(null)

	const [open, setOpen] = useState(false)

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

	const normalized = useMemo(() => {
		if (!Array.isArray(options)) return []
		// уникальные по id
		const map = new Map()
		for (const u of options) {
			const id = u?.id ?? null
			const name = (u?.name ?? '').trim()
			if (id == null || !name) continue
			if (!map.has(id)) map.set(id, { id, name })
		}
		return Array.from(map.values())
	}, [options])

	// ✅ если valueId нет, но valueName есть — пытаемся найти его в options и считать выбранным
	const resolved = useMemo(() => {
		if (valueId != null) {
			const found = normalized.find(x => x.id === valueId)
			if (found) return found
		}
		const vn = (valueName || '').trim()
		if (vn) {
			const foundByName = normalized.find(
				x => x.name.toLowerCase() === vn.toLowerCase(),
			)
			if (foundByName) return foundByName
			return { id: null, name: vn } // чтобы отобразился как выбранный
		}
		return { id: null, name: '' }
	}, [valueId, valueName, normalized])

	const hasValue = Boolean(resolved?.name)
	const labelMode = open || !hasValue ? 'inside' : 'border'
	const shownText = resolved?.name || ''

	const select = item => {
		onChange?.(item) // {id, name}
		setOpen(false)
	}

	const reset = () => {
		onChange?.({ id: null, name: '' })
		setOpen(false)
	}

	return (
		<div ref={rootRef} className={`relative ${widthClass}`}>
			<div className={open ? 'shadow-custom rounded-[5px]' : ''}>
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
							: 'border-2 border-[#EDF2F6] hover:border-[#C9D1F2]',
					].join(' ')}
				>
					<motion.span
						className={[
							'absolute left-[5px]  px-[4px] select-none pointer-events-none',
							open || hasValue ? 'text-[#7188F2]' : 'text-[#7188F2]/50',
							labelMode === 'border'
								? 'bg-white text-[8px]'
								: 'bg-transparent text-[8px] font-bold',
						].join(' ')}
						initial={false}
						animate={
							labelMode === 'border'
								? { top: -6, opacity: 1, scale: 1, y: 0 }
								: { top: '35%', opacity: 1, scale: 1.75, y: '-50%' }
						}
						transition={{ duration: 0.16, ease: 'easeInOut' }}
						style={{ transformOrigin: 'left top' }}
					>
						{label}
					</motion.span>

					<div className='w-full  px-[10px]  flex items-start justify-between gap-3'>
						<span
							className={[
								'text-[14px] leading-none truncate transition-colors duration-150',
								open ? 'text-[#6B74A6]' : 'text-[#343434]',
							].join(' ')}
							style={{ visibility: !open && hasValue ? 'visible' : 'hidden' }}
						>
							{shownText}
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
							<ul className='flex flex-col gap-[5px] p-[6px] pt-0 max-h-[300px] overflow-y-auto overscroll-contain'>
								{normalized.length ? (
									normalized.map(opt => {
										const active =
											resolved?.id != null && opt.id === resolved.id
										return (
											<li key={opt.id}>
												<button
													type='button'
													onClick={() => select(opt)}
													className={[
														'w-full h-[30px] flex items-center pl-[6px] text-[14px] border transition-colors cursor-pointer',
														active
															? 'bg-[#7188F2] text-white border-[#7188F2]'
															: 'text-[#343434] border-[#EDF2F6] hover:bg-[#7188F2] hover:text-white',
													].join(' ')}
												>
													{opt.name}
												</button>
											</li>
										)
									})
								) : (
									<li>
										<div className='w-full h-[30px] flex items-center pl-[6px] text-[12px] text-[#6B74A6]'>
											Нет менеджеров
										</div>
									</li>
								)}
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
