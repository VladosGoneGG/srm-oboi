import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import {
	default as Inlane,
	default as Medi,
} from '../../assets/svg/in-med.svg?react'

const DEFAULT_DATA = {
	city: {
		groups: [
			{
				label: 'Москва и МО',
				children: [
					'Москва',
					'Балашиха',
					'Подольск',
					'Мытищи',
					'Химки',
					'Люберцы',
					'Королев',
					'Красногорск',
				],
			},
			{
				label: 'Нижний Новгород',
				children: ['Нижний Новгород', 'Дзержинск', 'Бор', 'Кстово', 'Арзамас'],
			},
		],
	},
	district: {
		groups: [
			{
				label: 'Москва',
				children: [
					'Центральный',
					'Северный',
					'Северо-Восточный',
					'Восточный',
					'Юго-Восточный',
					'Южный',
					'Юго-Западный',
					'Западный',
					'Северо-Западный',
					'Зеленоградский',
					'Новомосковский',
					'Троицкий',
				],
			},
			{
				label: 'Нижний Новгород',
				children: ['Приволжский'],
			},
		],
	},
}

const CitySearch = ({
	data = DEFAULT_DATA,
	value, // { tab: 'city'|'district', group: string, items: string[] } (optional)
	onChange,
	onReset,
	widthClass = 'w-[150px]',
	placeholder = 'Город/округ',
}) => {
	const popoverId = useId()
	const rootRef = useRef(null)

	const [open, setOpen] = useState(false)

	const [tab, setTab] = useState('city') // 'city' | 'district'

	// groupOpen оставляем только для "Москва и МО" в городе и "Москва" в округе
	const [groupOpen, setGroupOpen] = useState('')
	const [singleGroup, setSingleGroup] = useState('')

	// multi включается ТОЛЬКО через радио у элементов
	const [multi, setMulti] = useState(false)
	const [showMultiBtn, setShowMultiBtn] = useState(false)

	const [selected, setSelected] = useState([])

	// placeholder по табу (как ты хотел)
	const tabPlaceholder = tab === 'city' ? 'Город' : 'Округ'

	// группы с нужной сортировкой под ТЗ
	const groups = useMemo(() => {
		const g = data?.[tab]?.groups ?? []

		// всегда: сначала Нижний Новгород, потом Москва/Москва и МО
		const order =
			tab === 'city'
				? ['Нижний Новгород', 'Москва и МО']
				: ['Нижний Новгород', 'Москва']
		const map = new Map(order.map((x, i) => [x, i]))
		return [...g].sort((a, b) => {
			const ai = map.has(a.label) ? map.get(a.label) : 999
			const bi = map.has(b.label) ? map.get(b.label) : 999
			return ai - bi
		})
	}, [data, tab])

	// синхронизация value извне
	useEffect(() => {
		if (!value) return
		if (value.tab) setTab(value.tab)

		if (value.group !== undefined) {
			setSingleGroup(value.group || '')
			setGroupOpen(value.group || '')
		}

		if (Array.isArray(value.items)) {
			setSelected(value.items)
			const isMulti = value.items.length > 1
			setMulti(isMulti)
			setShowMultiBtn(value.items.length > 0 || isMulti)
		}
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

	const titleValue = useMemo(() => {
		if (multi)
			return selected.length ? `Выбрано: ${selected.length}` : tabPlaceholder
		if (selected.length === 1) return selected[0]
		return singleGroup || tabPlaceholder
	}, [multi, selected, singleGroup, tabPlaceholder])

	// ✅ NEW: правильный флаг плейсхолдера, чтобы цвет был #BEC5E8
	const isPlaceholderShown = useMemo(() => {
		if (multi) return selected.length === 0
		// single: если ничего не выбрано и group пустой — это плейсхолдер
		return selected.length === 0 && !singleGroup
	}, [multi, selected.length, singleGroup])

	const setTabSafe = next => {
		setTab(next)
		setGroupOpen('')
		setSingleGroup('')
		setSelected([])
		setMulti(false)
		setShowMultiBtn(false)
		onChange?.({ tab: next, group: '', items: [] })
	}

	const reset = () => {
		setGroupOpen('')
		setSingleGroup('')
		setSelected([])
		setMulti(false)
		setShowMultiBtn(false)
		onReset?.()
		onChange?.({ tab, group: '', items: [] })
		setOpen(false)
	}

	// single выбор элемента (клик по тексту)
	const selectSingleItem = (groupLabel, itemLabel) => {
		setMulti(false)
		setShowMultiBtn(false)
		setSingleGroup(groupLabel)
		setSelected([itemLabel])
		onChange?.({ tab, group: groupLabel, items: [itemLabel] })
		setOpen(false)
	}

	// включение multi (только после клика по радио)
	const enableMultiFromRadio = groupLabel => {
		setShowMultiBtn(true)
		setMulti(true)
		setSingleGroup(groupLabel)
		onChange?.({ tab, group: groupLabel, items: selected })
	}

	const toggleMultiItem = (groupLabel, itemLabel) => {
		setSelected(prev => {
			const has = prev.includes(itemLabel)
			const next = has
				? prev.filter(x => x !== itemLabel)
				: [...prev, itemLabel]
			setSingleGroup(groupLabel)
			onChange?.({ tab, group: groupLabel, items: next })
			return next
		})
	}

	// раскрытие только там, где нужно
	const canExpandGroup = (tabValue, groupLabel) => {
		if (tabValue === 'city') return groupLabel === 'Москва и МО' // Нижний без списка
		return groupLabel === 'Москва' // в округе Москва раскрывается
	}

	const onGroupClick = labelValue => {
		// Нижний Новгород в CITY — это одиночный пункт без списка: выбрать и закрыть
		if (tab === 'city' && labelValue === 'Нижний Новгород') {
			selectSingleItem('Нижний Новгород', 'Нижний Новгород')
			return
		}

		// иначе просто открываем/закрываем список (без радио у названия)
		if (canExpandGroup(tab, labelValue)) {
			setGroupOpen(prev => (prev === labelValue ? '' : labelValue))
			setSingleGroup(labelValue)
			onChange?.({ tab, group: labelValue, items: selected })
		} else {
			// например Нижний Новгород в округе (там список из одного элемента) — просто открыть
			setGroupOpen(labelValue)
			setSingleGroup(labelValue)
			onChange?.({ tab, group: labelValue, items: selected })
		}
	}

	return (
		<div
			ref={rootRef}
			className='relative flex flex-col items-center justify-center'
		>
			{/* ПИЛЮЛЯ */}
			<div className={`w-[100px] `}>
				<div className='relative h-[18px]  rounded-[5px] bg-[#6477D2]'>
					<motion.div
						className='absolute top-[2px] bottom-[2px] w-1/2 rounded-[5px] bg-[#3F57C8]'
						animate={{ x: tab === 'city' ? 0 : '100%' }}
						transition={{ duration: 0.18 }}
					/>
					<div className='relative z-10 grid h-[15px] grid-cols-2'>
						<button
							type='button'
							onClick={() => setTabSafe('city')}
							className='text-[10px] text-white font-semibold leading-none cursor-pointer'
						>
							Город
						</button>
						<button
							type='button'
							onClick={() => setTabSafe('district')}
							className='text-[10px] text-white font-semibold leading-none cursor-pointer'
						>
							Округ
						</button>
					</div>
				</div>
			</div>

			{/* Инпут */}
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
					px-[10px] mb-[3px] z-40
				`}
			>
				<div className='flex h-full items-center justify-between gap-2'>
					<span
						className={`text-[11px] leading-none truncate ${
							isPlaceholderShown ? 'text-[#BEC5E8]' : 'text-[#343434]'
						}`}
					>
						{titleValue}
					</span>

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
							absolute left-0 top-[13px] z-50
							w-[150px]
							rounded-b-[10px] bg-[#576BC7]
							p-[5px]
						'
					>
						{/* Белый блок */}
						<div className='rounded-[5px] bg-white pb-[4px]'>
							<div className='max-h-[240px] overflow-y-auto'>
								<ul className='flex flex-col px-[5px] pt-[4px]'>
									{groups.map(g => {
										const isOpen = groupOpen === g.label
										const children = (g.children ?? []).map(x => ({ label: x }))

										// CITY: Нижний Новгород без списка
										const hideChildren =
											tab === 'city' && g.label === 'Нижний Новгород'

										return (
											<li key={g.label}>
												{/* Заголовок группы — БЕЗ радио + ✅ иконка толкает текст */}
												<div className='flex items-stretch justify-between gap-2'>
													<button
														type='button'
														onClick={() => onGroupClick(g.label)}
														className={` group w-full px-[5px] py-[7px] text-[10px] leading-none text-left cursor-pointer transition-all duration-150 ease-in-out hover:bg-[#7188F2] hover:text-white active:bg-[#7188F2] ${g.label === 'Москва и МО' ? 'text-black font-semibold' : 'text-[#343434]'} `}
													>
														<span className='flex items-center'>
															{/* ширина 0 -> 14px на hover, поэтому реально "толкает" */}
															<span
																className='
																	w-0 overflow-hidden
																	opacity-0 -translate-x-[2px]
																	transition-all duration-150 ease-in-out
																	group-hover:w-[14px] group-hover:opacity-100 group-hover:translate-x-0
																	flex-none
																'
															>
																<Medi />
															</span>

															<span
																className='
																	truncate
																	transition-transform duration-150 ease-in-out
																	group-hover:translate-x-[3px]
																'
															>
																{g.label}
															</span>
														</span>
													</button>
												</div>

												{/* Вложенный список (если нужен) */}
												<AnimatePresence>
													{!hideChildren && isOpen && (
														<motion.div
															initial={{ opacity: 0, height: 0 }}
															animate={{ opacity: 1, height: 'auto' }}
															exit={{ opacity: 0, height: 0 }}
															transition={{ duration: 0.16 }}
															className='overflow-hidden'
														>
															<ul className='pr-[2px] pb-[4px]'>
																{children.map(ch => {
																	const checked = multi
																		? selected.includes(ch.label)
																		: selected.length === 1 &&
																			selected[0] === ch.label

																	return (
																		<li key={ch.label}>
																			<div className='flex items-stretch justify-between gap-2'>
																				<button
																					type='button'
																					onClick={() =>
																						selectSingleItem(g.label, ch.label)
																					}
																					className='
																						flex-1 min-w-0
																						px-[5px] py-[7px]
																						text-[10px] leading-none
																						text-[#343434] text-left
																						cursor-pointer
																						transition-all duration-150 ease-in-out
																						hover:bg-[#7188F2] hover:text-white
																						active:bg-[#7188F2]
																					'
																				>
																					<span className='truncate'>
																						{ch.label}
																					</span>
																				</button>

																				<div className='flex items-center pr-[5px]'>
																					<button
																						type='button'
																						data-checked={
																							checked ? 'true' : 'false'
																						}
																						className='c-radio'
																						onClick={e => {
																							e.stopPropagation()
																							if (!multi)
																								enableMultiFromRadio(g.label)
																							toggleMultiItem(g.label, ch.label)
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
														</motion.div>
													)}
												</AnimatePresence>
											</li>
										)
									})}
								</ul>
							</div>

							{/* Сброс */}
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

						{/* Кнопка на синем фоне — только после клика по радио у элементов */}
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
											// в multi: закрыть, текст тот же
											if (multi) setOpen(false)
											else setMulti(true)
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

export default CitySearch
