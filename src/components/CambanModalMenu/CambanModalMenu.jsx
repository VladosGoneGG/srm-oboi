import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import MediIcon from '../../assets/svg/in-med.svg?react'

const DEFAULT_STATUSES = [
	{ label: 'Новый', dot: '#FFBE30' },
	{ label: 'Переговоры', dot: '#FFBE30' },
	{ label: 'Тестирует ИС', dot: '#22B009' },
	{ label: 'Уже клиент', dot: '#C670EE' },
	{ label: 'Отказ', dot: '#BEC5E8' },
	{ label: 'Забытый', dot: '#E7464F' },
	{ label: 'На паузе', dot: '#343434' },
	{ label: 'Черный список', dot: '#343434' },
	{ label: 'Закрылись', dot: '#BEC5E8' },
	{ label: 'Напрямую', dot: '#BEC5E8' },
]

const normalizeOptions = opts =>
	opts.map(o => (typeof o === 'string' ? { label: o, dot: '#AAB2D8' } : o))

const CambanModalMenu = ({
	options = DEFAULT_STATUSES,
	value,
	onChange,
	title = 'Новый',
	widthClass = 'w-[120px]',
	heightClass = 'h-[20px]',
	defaultBorder = '#22B009',
}) => {
	const popoverId = useId()
	const rootRef = useRef(null)

	const opts = useMemo(() => normalizeOptions(options), [options])

	const [open, setOpen] = useState(false)
	const [local, setLocal] = useState(value ?? '')
	const [btnHover, setBtnHover] = useState(false)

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

	const selectedDot = useMemo(() => {
		if (!local) return null
		return opts.find(x => x.label === local)?.dot ?? null
	}, [opts, local])

	// ✅ цвет для дефолтного title (Новый) — чтобы бордер/ховер были жёлтыми, пока local пустой
	const titleDot = useMemo(() => {
		if (!title) return null
		return opts.find(x => x.label === title)?.dot ?? null
	}, [opts, title])

	const activeDot = selectedDot || titleDot

	const borderColor = activeDot || defaultBorder
	const hoverBg = activeDot || '#7188F2'

	const select = v => {
		setLocal(v)
		onChange?.(v)
		setOpen(false)
	}

	const buttonBg = open ? '#fff' : btnHover ? hoverBg : '#fff'
	const buttonText = open ? '#576BC7' : btnHover ? '#fff' : '#343434'
	const iconColor = open ? '#7188F2' : btnHover ? '#fff' : '#BEC5E8'

	const closedText = local || title

	return (
		<div ref={rootRef} className={`relative ${widthClass}`}>
			<div className={open ? 'shadow-custom rounded-[5px]' : ''}>
				{/* Поле */}
				<motion.button
					type='button'
					onClick={() => setOpen(v => !v)}
					onPointerEnter={() => setBtnHover(true)}
					onPointerLeave={() => setBtnHover(false)}
					aria-expanded={open}
					aria-controls={popoverId}
					className={[
						'relative w-full flex items-center justify-between',
						heightClass,
						'text-center cursor-pointer outline-none',
						'rounded-[2px]',
						'transition-colors duration-150',
						open
							? 'rounded-b-[0px] border-b-0 border-transparent shadow-custom'
							: 'border-2 hover:border-[#C9D1F2]',
					].join(' ')}
					style={{
						borderColor: open ? 'transparent' : borderColor,
						backgroundColor: buttonBg,
						color: buttonText,
					}}
				>
					<div className='relative w-full px-[6px] flex items-center'>
						<span
							className={`
								text-[10px] font-semibold leading-none truncate
								${!open && closedText ? 'absolute left-1/2 -translate-x-1/2' : ''}
							`}
							style={{
								color: open ? '#576BC7' : buttonText,
								pointerEvents: 'none',
							}}
						>
							{open ? 'Этапы канбана' : closedText}
						</span>

						{/* MediIcon скрыт когда закрыто, показан когда open */}
						<motion.span
							className='ml-auto inline-flex'
							style={{
								color: iconColor,
								visibility: open ? 'visible' : 'hidden',
							}}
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
							<ul className='flex flex-col gap-[5px] p-[6px]'>
								{opts.map(({ label: itemLabel, dot }) => {
									const active = local === itemLabel

									return (
										<li key={itemLabel}>
											<button
												type='button'
												onClick={() => select(itemLabel)}
												className='
													w-full h-[20px]
													flex items-center gap-2 pl-[6px] pr-[6px]
													text-[10px] text-[#343434]
													border border-[#EDF2F6]
													hover:bg-[#7188F2] hover:text-white
													transition-colors cursor-pointer
												'
												style={{ borderColor: active ? dot : undefined }}
											>
												<span
													className='h-[6px] w-[6px] rounded-full flex-none'
													style={{ backgroundColor: dot }}
												/>
												<span className='truncate'>{itemLabel}</span>
											</button>
										</li>
									)
								})}
							</ul>
						</motion.div>
					)}
				</AnimatePresence>
			</div>
		</div>
	)
}

export default CambanModalMenu
