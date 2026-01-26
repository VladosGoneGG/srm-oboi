import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Inlane from '../../assets/svg/in-med.svg?react'

import { setFilter } from '../../features/cards/cardsFiltersSlice'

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

const Camban = ({
	options = DEFAULT_STATUSES,
	placeholder = 'Канбан',
	label = 'Канбан',
	widthClass = 'w-[140px]',
}) => {
	const dispatch = useDispatch()

	// ✅ применённые статусы из стора (фактически фильтруют список)
	const applied = useSelector(s => s.cardsFilters.statuses) || []

	const popoverId = useId()
	const rootRef = useRef(null)

	const opts = useMemo(() => normalizeOptions(options), [options])

	const [open, setOpen] = useState(false)

	// multi включается ТОЛЬКО через радио
	const [multi, setMulti] = useState(false)
	const [showMultiBtn, setShowMultiBtn] = useState(false)

	// single режим (клик по строке)
	const [single, setSingle] = useState('')

	// ✅ selected — это "черновик" для мультивыбора (НЕ применяет фильтр пока не нажмёшь кнопку)
	const [selected, setSelected] = useState([])

	const singleDot = useMemo(() => {
		if (!single) return null
		return opts.find(x => x.label === single)?.dot ?? '#AAB2D8'
	}, [opts, single])

	// ✅ гидратация из стора:
	// - applied управляет тем, что реально фильтруется
	// - selected и UI подстраиваем под applied при открытии/смене фильтра
	useEffect(() => {
		const v = Array.isArray(applied) ? applied : []
		setSelected(v)
		setSingle(v[0] ?? '')

		if (v.length > 1) {
			setMulti(true)
			setShowMultiBtn(true)
		} else {
			setMulti(false)
			setShowMultiBtn(false)
		}
	}, [applied])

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

	const titleIsSelected = useMemo(() => {
		if (multi) return applied.length > 0
		return !!single
	}, [multi, applied.length, single])

	const titleValue = useMemo(() => {
		if (multi)
			return applied.length ? `Выбрано: ${applied.length}` : placeholder
		return single || placeholder
	}, [multi, applied.length, single, placeholder])

	// ✅ single выбор применяем сразу (как раньше)
	const selectSingle = labelValue => {
		setMulti(false)
		setShowMultiBtn(false)

		setSelected(labelValue ? [labelValue] : [])
		setSingle(labelValue)

		dispatch(
			setFilter({ key: 'statuses', value: labelValue ? [labelValue] : [] }),
		)
		setOpen(false)
	}

	// включаем мульти по клику на радио (но НЕ применяем фильтр)
	const enableMultiFromRadio = () => {
		setShowMultiBtn(true)
		setMulti(true)

		// если еще ничего не отмечено — положим текущий single (для удобства)
		setSelected(cur => (cur.length ? cur : single ? [single] : []))
	}

	// ✅ toggling чекбокса меняет только "черновик" selected (НЕ диспатчит)
	const toggleDraftItem = labelValue => {
		setSelected(prev => {
			const has = prev.includes(labelValue)
			return has ? prev.filter(x => x !== labelValue) : [...prev, labelValue]
		})
	}

	const applyMulti = () => {
		// ✅ применяем фильтр только тут
		dispatch(setFilter({ key: 'statuses', value: selected }))
		// оставляем multi режим (можно закрыть попап)
		setOpen(false)
	}

	const reset = () => {
		setSingle('')
		setSelected([])
		setMulti(false)
		setShowMultiBtn(false)

		dispatch(setFilter({ key: 'statuses', value: [] }))
		setOpen(false)
	}

	return (
		<div
			ref={rootRef}
			className='relative flex flex-col items-center justify-center '
		>
			<p className='text-[10px] text-white relative bottom-[3px] font-semibold'>
				{label}
			</p>

			<button
				type='button'
				onClick={() => setOpen(v => !v)}
				aria-expanded={open}
				aria-controls={popoverId}
				className={`
					${widthClass} h-[25px]
					rounded-[5px] bg-white
					ring-1 ring-indigo-500/60
					hover:ring-indigo-500
					focus:outline-none
					cursor-pointer
					px-[10px]
				`}
			>
				<div className='flex h-full items-center justify-between gap-2'>
					<div className='flex items-center gap-2 min-w-0'>
						{/* точка только в single режиме */}
						{!multi && single ? (
							<span
								className='h-[6px] w-[6px] rounded-full flex-none'
								style={{ backgroundColor: singleDot }}
							/>
						) : null}

						<span
							className={`text-[11px] leading-none truncate ${
								titleIsSelected ? 'text-[#343434]' : 'text-[#BEC5E8]'
							}`}
						>
							{titleValue}
						</span>
					</div>

					<span className='grid h-[14px] w-[14px] place-items-center text-[#BEC5E8]'>
						<Inlane />
					</span>
				</div>
			</button>

			<AnimatePresence>
				{open && (
					<motion.div
						id={popoverId}
						initial={{ opacity: 0, y: 0, scale: 1 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: 0, scale: 1 }}
						transition={{ duration: 0.16 }}
						className='
							absolute left-0 top-[10px] z-50
							w-[144px]
							rounded-b-[10px] bg-[#576BC7]
							p-[5px]
						'
					>
						<div className='rounded-[5px] bg-white pb-[4px]'>
							<div className='max-h-[250px] overflow-y-auto'>
								<ul className='flex flex-col px-[5px] pt-[4px]'>
									{opts.map(({ label: labelValue, dot }) => {
										// ✅ галочка в мульти — по draft selected
										// ✅ в single — по single
										const checked = multi
											? selected.includes(labelValue)
											: single === labelValue

										return (
											<li key={labelValue}>
												<div className='flex items-stretch justify-between gap-2'>
													<button
														type='button'
														onClick={() => selectSingle(labelValue)}
														className='
															flex-1 min-w-0
															px-[5px] py-[7px]
															text-[10px] leading-none
															text-[#343434]
															text-left
															cursor-pointer
															transition-all duration-150 ease-in-out
															hover:bg-[#7188F2] hover:text-white
															active:bg-[#7188F2]
															flex items-center gap-2
														'
													>
														<span
															className='h-[6px] w-[6px] rounded-full flex-none'
															style={{ backgroundColor: dot }}
														/>
														<span className='truncate'>{labelValue}</span>
													</button>

													<div className='flex items-center pr-[5px]'>
														<button
															type='button'
															data-checked={checked ? 'true' : 'false'}
															className='c-radio'
															onClick={e => {
																e.stopPropagation()

																if (!multi) {
																	enableMultiFromRadio()
																	// ✅ только toggling draft, НЕ применяем фильтр
																	setSelected(prev => {
																		const base = prev.length
																			? prev
																			: single
																				? [single]
																				: []
																		const has = base.includes(labelValue)
																		return has
																			? base.filter(x => x !== labelValue)
																			: [...base, labelValue]
																	})
																	return
																}

																toggleDraftItem(labelValue)
															}}
														>
															<span className='c-radio__dot' />
														</button>
													</div>
												</div>
											</li>
										)
									})}
								</ul>
							</div>

							<div className='px-[5px] pt-[4px]'>
								<button
									type='button'
									onClick={reset}
									className='
										w-full
										bg-[#EDF0F6]
										py-[7px] text-[#343434]
										text-[10px] leading-none cursor-pointer
										hover:bg-black hover:text-white
										active:bg-[#EDF0F6] active:text-[#343434]
										transition-all duration-150 ease-in-out
									'
								>
									Сбросить
								</button>
							</div>
						</div>

						{/* ✅ кнопка "Выбрать несколько" теперь ПРИМЕНЯЕТ фильтр */}
						<AnimatePresence>
							{showMultiBtn && (
								<motion.div
									initial={{ opacity: 0, y: -4 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, y: -4 }}
									transition={{ duration: 0.16 }}
									className='pt-[4px]'
								>
									<button
										type='button'
										onClick={() => {
											// если multi уже включён — применяем выбранное
											if (multi) applyMulti()
											else {
												setMulti(true)
												// не применяем, просто включаем режим
											}
										}}
										className='
											w-full
											bg-[#343434]
											py-[7px] text-white
											text-[10px] leading-none cursor-pointer
											hover:bg-[#7188F2] active:bg-[#FAFAFA] active:text-[#343434]
											transition-all duration-150 ease-in-out
											rounded-[5px]
										'
									>
										Выбрать несколько
									</button>
								</motion.div>
							)}
						</AnimatePresence>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	)
}

export default Camban
