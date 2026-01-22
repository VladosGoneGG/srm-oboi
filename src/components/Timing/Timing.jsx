import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useMemo, useRef, useState } from 'react'

const clampDate = value => (value ? value : '')

// YYYY-MM-DD -> DD.MM.YYYY (для отображения в закрытом состоянии)
function formatRu(dateStr) {
	if (!dateStr) return '—'
	const [y, m, d] = dateStr.split('-')
	if (!y || !m || !d) return '—'
	return `${d}.${m}.${y}`
}

export default function Timing({
	value,
	onChange,
	onApply,
	onReset,
	placeholderFrom = '',
	placeholderTo = '',
}) {
	const popoverId = useId()
	const rootRef = useRef(null)

	const [open, setOpen] = useState(false)
	const [local, setLocal] = useState(() => ({
		from: value?.from ?? '',
		to: value?.to ?? '',
	}))

	useEffect(() => {
		if (!value) return
		setLocal({ from: value.from ?? '', to: value.to ?? '' })
	}, [value?.from, value?.to])

	const displayDate = v => {
		if (!v) return ''
		return v.includes('-') ? formatRu(v) : v
	}

	const fromText = useMemo(
		() => (local.from ? displayDate(local.from) : placeholderFrom),
		[local.from, placeholderFrom],
	)
	const toText = useMemo(
		() => (local.to ? displayDate(local.to) : placeholderTo),
		[local.to, placeholderTo],
	)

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

	const emit = next => {
		setLocal(next)
		onChange?.(next)
	}

	const handleApply = () => {
		const next = { ...local }
		if (next.from && next.to && next.from > next.to) {
			const tmp = next.from
			next.from = next.to
			next.to = tmp
			emit(next)
		}
		onApply?.(next)
		setOpen(false)
	}

	const handleResetAll = () => {
		const next = { from: '', to: '' }
		emit(next)
		onReset?.()
	}

	return (
		<div ref={rootRef} className='relative inline-flex'>
			{/* Закрытое состояние */}
			<button
				type='button'
				onClick={() => setOpen(v => !v)}
				aria-expanded={open}
				aria-controls={popoverId}
				className='w-[100px] rounded-[5px] bg-white p-0 text-left ring-1 ring-indigo-500/60 hover:ring-indigo-500 focus:outline-none cursor-pointer'
			>
				<div className='flex flex-col overflow-hidden rounded-xl'>
					<div className='flex items-center gap-2 px-2 py-[5px]'>
						<span className='text-[10px] leading-none text-[#BEC5E8] font-semibold'>
							от
						</span>
						<span className='text-[10px] leading-none text-[#343434]'>
							{fromText || 'дд.мм.гггг'}
						</span>
					</div>

					<div className='h-px bg-[#576BC7]' />

					<div className='flex items-center gap-2 px-2 py-[5px]'>
						<span className='text-[10px] leading-none text-[#BEC5E8] font-semibold'>
							по
						</span>
						<span className='text-[10px] leading-none text-[#343434]'>
							{toText || 'дд.мм.гггг'}
						</span>
					</div>
				</div>
			</button>

			{/* Поповер */}
			<AnimatePresence>
				{open && (
					<motion.div
						id={popoverId}
						initial={{ opacity: 0, y: -6, scale: 0.98 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: 0, scale: 1 }}
						transition={{ duration: 0.16 }}
						className='absolute left-[-5px] top-[calc(100%+2px)] z-50
							w-[130px] h-[120px]
							rounded-b-[10px] rounded-l-[10px] bg-[#576BC7]
							p-[5px] '
					>
						<div className='flex h-full flex-col gap-[5px]'>
							{/* FROM */}
							<div className='rounded-[5px] bg-white px-[5px] h-[26px] flex items-center'>
								<div className='flex items-center gap-2 w-full'>
									<span className='text-[10px] leading-none text-[#BEC5E8] font-semibold'>
										от
									</span>

									<div className='relative  flex-1 top-[-2.8px]'>
										<input
											type='date'
											value={clampDate(local.from)}
											onChange={e => emit({ ...local, from: e.target.value })}
											className='w-full bg-transparent text-[10px] leading-none text-black outline-none  placeholder:text-black'
										/>

										{/* Фейковый плейсхолдер, потому что у input[type=date] placeholder не работает стабильно */}
										{!local.from && (
											<div className='pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-[10px] leading-none text-black'></div>
										)}
									</div>
								</div>
							</div>

							{/* TO */}
							<div className='rounded-[5px] bg-white px-[5px] h-[25px] flex items-center'>
								<div className='flex items-center gap-2 w-full'>
									<span className='text-[10px] leading-none text-[#BEC5E8] font-semibold'>
										по
									</span>

									<div className='relative flex-1 top-[-2.8px]'>
										<input
											type='date'
											value={clampDate(local.to)}
											onChange={e => emit({ ...local, to: e.target.value })}
											className='w-full bg-transparent text-[10px] leading-none text-black outline-none  placeholder:text-black'
										/>

										{!local.to && (
											<div className='pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-[10px] leading-none text-black'></div>
										)}
									</div>
								</div>
							</div>

							{/* APPLY */}
							<button
								type='button'
								onClick={handleApply}
								className=' w-full rounded-[5px] bg-[#343434] h-[25px] text-[10px] leading-none text-white cursor-pointer hover:bg-[#7188F2] active:bg-white active:text-black transition-all duration-150 ease-in-out'
							>
								Применить
							</button>

							{/* RESET */}
							<button
								type='button'
								onClick={handleResetAll}
								className='w-full h-[25px] rounded-[5px] text-center text-[10px] leading-none text-white cursor-pointer hover:bg-[#7188F2] active:bg-white active:text-black transition-all duration-150 ease-in-out'
							>
								Сбросить
							</button>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	)
}
