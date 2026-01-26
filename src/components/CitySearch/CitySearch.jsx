import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
	default as Inlane,
	default as Medi,
} from '../../assets/svg/in-med.svg?react'
import { setFilter } from '../../features/cards/cardsFiltersSlice'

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

const uniq = arr =>
	Array.from(new Set(arr.map(x => String(x).trim()).filter(Boolean)))

const CitySearch = ({
	data = DEFAULT_DATA,
	widthClass = 'w-[150px]',
	placeholder = 'Город/округ',
}) => {
	const dispatch = useDispatch()
	const popoverId = useId()
	const rootRef = useRef(null)

	const geoTab = useSelector(s => s.cardsFilters.geoTab) || 'city'
	const cities = useSelector(s => s.cardsFilters.cities) || []
	const districts = useSelector(s => s.cardsFilters.districts) || []

	const [open, setOpen] = useState(false)

	const [tab, setTab] = useState(geoTab) // 'city' | 'district'
	const [groupOpen, setGroupOpen] = useState('')
	const [singleGroup, setSingleGroup] = useState('')

	// ✅ multi включается только после радио, а применяется кнопкой
	const [multi, setMulti] = useState(false)
	const [showMultiBtn, setShowMultiBtn] = useState(false)

	// ✅ ВАЖНО: selected = то, что реально применено в фильтре (из стора)
	// draftSelected = то, что пользователь нащёлкал чекбоксами
	const [selected, setSelected] = useState([])
	const [draftSelected, setDraftSelected] = useState([])

	// placeholder по табу
	const tabPlaceholder = tab === 'city' ? 'Город' : 'Округ'

	// группы с нужной сортировкой под ТЗ
	const groups = useMemo(() => {
		const g = data?.[tab]?.groups ?? []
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

	// ✅ синхронизируемся со стором
	useEffect(() => {
		const t = geoTab === 'district' ? 'district' : 'city'
		setTab(t)

		const applied = t === 'city' ? cities : districts
		const arr = uniq(Array.isArray(applied) ? applied : [])
		setSelected(arr)
		setDraftSelected(arr)

		const isMulti = arr.length > 1
		setMulti(isMulti)
		setShowMultiBtn(arr.length > 0 || isMulti)

		// попытка подсветить group (не критично)
		if (arr.length === 1) {
			const one = arr[0]
			const found = (data?.[t]?.groups ?? []).find(gr =>
				(gr.children ?? []).includes(one),
			)
			setSingleGroup(found?.label || '')
		} else {
			setSingleGroup('')
		}
	}, [geoTab, cities, districts, data])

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

	const isPlaceholderShown = useMemo(() => {
		if (multi) return selected.length === 0
		return selected.length === 0 && !singleGroup
	}, [multi, selected.length, singleGroup])

	const setTabSafe = next => {
		setTab(next)
		setGroupOpen('')
		setSingleGroup('')
		setSelected([])
		setDraftSelected([])
		setMulti(false)
		setShowMultiBtn(false)

		// ✅ таб + сброс противоположного фильтра
		dispatch(setFilter({ key: 'geoTab', value: next }))
		if (next === 'city') {
			dispatch(setFilter({ key: 'districts', value: [] }))
			dispatch(setFilter({ key: 'cities', value: [] }))
		} else {
			dispatch(setFilter({ key: 'cities', value: [] }))
			dispatch(setFilter({ key: 'districts', value: [] }))
		}
	}

	const reset = () => {
		setGroupOpen('')
		setSingleGroup('')
		setSelected([])
		setDraftSelected([])
		setMulti(false)
		setShowMultiBtn(false)

		dispatch(setFilter({ key: 'geoTab', value: tab }))
		dispatch(setFilter({ key: 'cities', value: [] }))
		dispatch(setFilter({ key: 'districts', value: [] }))

		setOpen(false)
	}

	// ✅ single выбор (клик по тексту) — применяем сразу
	const selectSingleItem = (groupLabel, itemLabel) => {
		const item = String(itemLabel ?? '').trim()
		setMulti(false)
		setShowMultiBtn(false)
		setSingleGroup(groupLabel)
		setSelected([item])
		setDraftSelected([item])

		dispatch(setFilter({ key: 'geoTab', value: tab }))
		if (tab === 'city') {
			dispatch(setFilter({ key: 'cities', value: [item] }))
			dispatch(setFilter({ key: 'districts', value: [] }))
		} else {
			dispatch(setFilter({ key: 'districts', value: [item] }))
			dispatch(setFilter({ key: 'cities', value: [] }))
		}

		setOpen(false)
	}

	// ✅ radio -> включаем multi, но НЕ применяем фильтр сразу
	const enableMultiFromRadio = groupLabel => {
		setShowMultiBtn(true)
		setMulti(true)
		setSingleGroup(groupLabel)
	}

	// ✅ чекбоксы меняют ТОЛЬКО draftSelected
	const toggleDraftItem = (groupLabel, itemLabel) => {
		const item = String(itemLabel ?? '').trim()
		setSingleGroup(groupLabel)
		setDraftSelected(prev => {
			const has = prev.includes(item)
			return has ? prev.filter(x => x !== item) : [...prev, item]
		})
	}

	// ✅ применить multi ТОЛЬКО по кнопке
	const applyMulti = () => {
		const next = uniq(draftSelected)

		setSelected(next)
		dispatch(setFilter({ key: 'geoTab', value: tab }))

		if (tab === 'city') {
			dispatch(setFilter({ key: 'cities', value: next }))
			dispatch(setFilter({ key: 'districts', value: [] }))
		} else {
			dispatch(setFilter({ key: 'districts', value: next }))
			dispatch(setFilter({ key: 'cities', value: [] }))
		}

		setOpen(false)
	}

	// раскрытие только там, где нужно
	const canExpandGroup = (tabValue, groupLabel) => {
		if (tabValue === 'city') return groupLabel === 'Москва и МО'
		return groupLabel === 'Москва'
	}

	const onGroupClick = labelValue => {
		// Нижний Новгород в CITY — одиночный пункт: выбрать и закрыть
		if (tab === 'city' && labelValue === 'Нижний Новгород') {
			selectSingleItem('Нижний Новгород', 'Нижний Новгород')
			return
		}

		if (canExpandGroup(tab, labelValue)) {
			setGroupOpen(prev => (prev === labelValue ? '' : labelValue))
			setSingleGroup(labelValue)
		} else {
			setGroupOpen(labelValue)
			setSingleGroup(labelValue)
		}
	}

	return (
		<div
			ref={rootRef}
			className='relative flex flex-col items-center justify-center'
		>
			{/* ПИЛЮЛЯ */}
			<div className={`w-[100px] `}>
				<div className='relative h-[20px]  rounded-[5px] bg-[#6477D2]'>
					<motion.div
						className='absolute top-[2px] bottom-[2px] w-1/2 rounded-[5px] bg-[#3F57C8]'
						animate={{ x: tab === 'city' ? 0 : '100%' }}
						transition={{ duration: 0.18 }}
					/>
					<div className='relative z-10 top-[2px] grid h-[15px] grid-cols-2'>
						<button
							type='button'
							onClick={() => setTabSafe('city')}
							className='text-[9px] text-white font-semibold leading-none cursor-pointer'
						>
							Город
						</button>
						<button
							type='button'
							onClick={() => setTabSafe('district')}
							className='text-[9px] text-white font-semibold leading-none cursor-pointer'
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
					px-[10px] mb-[5px] z-40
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
							absolute left-0 top-[20px] z-50
							w-[150px]
							rounded-b-[10px] bg-[#576BC7]
							p-[5px]
						'
					>
						<div className='rounded-[5px] bg-white pb-[4px]'>
							<div className='max-h-[240px] overflow-y-auto'>
								<ul className='flex flex-col px-[5px] pt-[4px]'>
									{groups.map(g => {
										const isOpen = groupOpen === g.label
										const children = (g.children ?? []).map(x => ({ label: x }))

										const hideChildren =
											tab === 'city' && g.label === 'Нижний Новгород'

										return (
											<li key={g.label}>
												<div className='flex items-stretch justify-between gap-2'>
													<button
														type='button'
														onClick={() => onGroupClick(g.label)}
														className={` group w-full px-[5px] py-[7px] text-[10px] leading-none text-left cursor-pointer transition-all duration-150 ease-in-out hover:bg-[#7188F2] hover:text-white active:bg-[#7188F2] ${g.label === 'Москва и МО' ? 'text-black font-semibold' : 'text-[#343434]'} `}
													>
														<span className='flex items-center'>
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
																		? draftSelected.includes(ch.label)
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
																							toggleDraftItem(g.label, ch.label)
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
										onClick={applyMulti}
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
