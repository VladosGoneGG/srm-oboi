import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import MediAdr from '../../assets/svg/in-med.svg?react'
import NoFormIcon from '../../assets/svg/noform.svg?react'
import PlusLeft from '../../assets/svg/pluse.svg?react'
import SalonIcon from '../../assets/svg/salon.svg?react'
import SkladIcon from '../../assets/svg/sklad.svg?react'
import YesFormIcon from '../../assets/svg/yesform.svg?react'

import DocCheckbox from '../DocCheckbox/DocCheckbox'
import ModalLeftAdresCard from '../ModalLeftAdresCard/ModalLeftAdresCard'

import { toggleOpen } from '../../features/cardModal/addressesSlice'
import { makeSelectCardById } from '../../features/cards/cardSelectors'

const EASE_SOFT = [0.22, 1, 0.36, 1]
const EASE_CLOSE = [0.4, 0, 1, 1]

const T_ACCORDION_OPEN = { duration: 0.42, ease: EASE_SOFT }
const T_ACCORDION_CLOSE = { duration: 0.22, ease: EASE_CLOSE }

const T_WRAP = { duration: 0.42, ease: EASE_SOFT }
const T_ITEM = { duration: 0.36, ease: EASE_SOFT }
const T_BTN = { duration: 0.34, ease: EASE_SOFT }
const T_ICON = { duration: 0.35, ease: EASE_SOFT }

const makeEmptyForm = () => ({
	city: '',
	district: '',
	address: '',
	location: '',
	driveInfo: '',
	inMoscowRegion: false,
})

const buildItemsFromCard = card => {
	const arr = card?.settings?.addresses
	if (!Array.isArray(arr)) return []

	return arr.map((a, idx) => ({
		// ✅ стабильный локальный id
		id: `addr:${idx}:${(a?.city ?? '').trim()}|${(a?.street ?? '').trim()}|${(a?.building ?? '').trim()}|${(a?.comment ?? '').trim()}`,
		city: a?.city ?? '',
		district: '',
		address: [a?.street, a?.building].filter(Boolean).join(', '),
		location: '',
		driveInfo: a?.comment ?? '',
		inMoscowRegion: false,
		placeType: 'salon',
	}))
}

// ✅ ВНЕ компонента — стили те же
const FloatingInput = ({ label, value, onChange, rightIcon }) => {
	const [focused, setFocused] = useState(false)
	const active = focused || (value ?? '').length > 0

	return (
		<div className='w-full relative'>
			<motion.span
				className={[
					'absolute left-[10px] px-[4px] select-none pointer-events-none',
					active
						? 'bg-white text-[#7188F2] text-[8px]'
						: 'bg-transparent text-[#7188F2]/50 text-[12px]',
				].join(' ')}
				initial={false}
				animate={
					active
						? { top: -4, x: 6, y: 0, opacity: 1, scale: 1 }
						: { top: '50%', x: 0, y: '-50%', opacity: 1, scale: 1 }
				}
				transition={{ duration: 0.22, ease: EASE_SOFT }}
			>
				{label}
			</motion.span>

			<input
				value={value}
				onChange={e => onChange(e.target.value)}
				onFocus={() => setFocused(true)}
				onBlur={() => setFocused(false)}
				className={[
					'w-full h-[35px] px-[10px] pr-[40px] rounded-[2px] outline-none',
					'border border-[#EDF2F6] hover:border-[#7188F2] hover:border-2 bg-white text-black text-[12px] transition-colors ease-in-out',
				].join(' ')}
			/>

			{rightIcon && (
				<div className='absolute right-[10px] top-1/2 -translate-y-1/2 pointer-events-none'>
					{rightIcon}
				</div>
			)}
		</div>
	)
}

const PillBtn = ({ active, onClick, pillId, children }) => {
	return (
		<button
			type='button'
			className={[
				'relative h-[35px] rounded-[2px] flex items-center justify-center gap-[8px] text-[12px] cursor-pointer select-none',
				active ? 'text-black' : 'text-black',
			].join(' ')}
			onClick={e => {
				e.stopPropagation()
				onClick()
			}}
		>
			{active && (
				<motion.div
					layoutId={`pill-${pillId}`}
					transition={{ type: 'spring', stiffness: 420, damping: 34 }}
					className='absolute inset-0 rounded-[2px] bg-white border border-[#EDF2F6]'
				/>
			)}
			<span className='relative z-10 flex items-center gap-[10px]'>
				{children}
			</span>
		</button>
	)
}

const ModalLeftAdres = () => {
	const dispatch = useDispatch()

	// ✅ cardId из модалки
	const cardId = useSelector(s => s.cardModal.cardId)

	// ✅ card из RTKQ cache
	const selectCard = useMemo(
		() => (cardId != null ? makeSelectCardById(cardId) : null),
		[cardId],
	)
	const card = useSelector(state => (selectCard ? selectCard(state) : null))

	// accordion open — из redux UI
	const open = useSelector(s => s.cardAddresses.open)

	// ✅ ЛОКАЛЬНОЕ СОСТОЯНИЕ (items + форма)
	const [items, setItems] = useState([])
	const [adding, setAdding] = useState(false)
	const [editingId, setEditingId] = useState(null)

	const [placeType, setPlaceTypeLocal] = useState('salon')
	const [form, setForm] = useState(makeEmptyForm())

	const pillId = useId()
	const formAnchorRef = useRef(null)
	const [clip, setClip] = useState(true)

	const isEditing = editingId != null
	const currentEditingItem = useMemo(
		() => items.find(x => x.id === editingId) || null,
		[items, editingId],
	)

	// ✅ 1) при смене card — один раз загружаем addresses в локальный items
	// (не каждый ререндер, без hydrateFromCard)
	useEffect(() => {
		setItems(buildItemsFromCard(card))
		// сброс формы при переключении карточки
		setAdding(false)
		setEditingId(null)
		setPlaceTypeLocal('salon')
		setForm(makeEmptyForm())
	}, [card?.id]) // важно: только когда реально поменяли карточку

	// скролл к форме
	useEffect(() => {
		if (!open || !adding) return
		formAnchorRef.current?.scrollIntoView({
			behavior: 'smooth',
			block: 'nearest',
		})
	}, [open, adding])

	const openAdd = () => {
		setAdding(true)
		setEditingId(null)
		setPlaceTypeLocal('salon')
		setForm(makeEmptyForm())
	}

	const openEdit = item => {
		setAdding(true)
		setEditingId(item.id)
		setPlaceTypeLocal(item.placeType ?? 'salon')
		setForm({
			city: item.city ?? '',
			district: item.district ?? '',
			address: item.address ?? '',
			location: item.location ?? '',
			driveInfo: item.driveInfo ?? '',
			inMoscowRegion: !!item.inMoscowRegion,
		})
	}

	const cancel = () => {
		setAdding(false)
		setEditingId(null)
		setPlaceTypeLocal('salon')
		setForm(makeEmptyForm())
	}

	const saveLocal = () => {
		// собираем новый item из формы
		const nextItem = {
			city: form.city ?? '',
			district: form.district ?? '',
			address: form.address ?? '',
			location: form.location ?? '',
			driveInfo: form.driveInfo ?? '',
			inMoscowRegion: !!form.inMoscowRegion,
			placeType,
		}

		if (isEditing) {
			setItems(prev =>
				prev.map(x => (x.id === editingId ? { ...x, ...nextItem } : x)),
			)
		} else {
			const id =
				typeof crypto !== 'undefined' && crypto.randomUUID
					? `addr:${crypto.randomUUID()}`
					: `addr:${Date.now()}`
			setItems(prev => [...prev, { id, ...nextItem }])
		}

		// закрываем форму
		setAdding(false)
		setEditingId(null)
		setPlaceTypeLocal('salon')
		setForm(makeEmptyForm())
	}

	return (
		<div className='w-full flex flex-col rounded-[2px]'>
			<div
				className='w-full h-[40px] px-[15px] bg-[#EDF2F6] flex items-center justify-between rounded-[2px] cursor-pointer text-black hover:text-[#576BC7] transition-colors ease-in-out'
				onClick={() => {
					setClip(true)
					dispatch(toggleOpen())
				}}
			>
				<p className='text-[16px] font-bold'>Адреса</p>

				<motion.span
					initial={false}
					animate={{
						rotate: open ? 180 : 0,
						color: open ? '#7188F2' : '#343434',
					}}
					transition={T_ICON}
					className='inline-flex'
				>
					<MediAdr />
				</motion.span>
			</div>

			<AnimatePresence initial={false} onExitComplete={() => setClip(false)}>
				{open && (
					<motion.div
						key='addresses'
						variants={{
							open: {
								gridTemplateRows: '1fr',
								opacity: 1,
								transition: T_ACCORDION_OPEN,
							},
							closed: {
								gridTemplateRows: '0fr',
								opacity: 0,
								transition: T_ACCORDION_CLOSE,
							},
						}}
						initial='closed'
						animate='open'
						exit='closed'
						className='w-full grid'
						onAnimationStart={() => setClip(true)}
						onAnimationComplete={() => {
							if (open) setClip(false)
						}}
					>
						<div className={clip ? 'overflow-hidden' : 'overflow-visible'}>
							<div className='w-full flex flex-col gap-[5px] mt-[5px] px-[5px]'>
								{/* СПИСОК КАРТОЧЕК */}
								{items.length > 0 && (
									<div className='w-full flex flex-col gap-[5px]'>
										<AnimatePresence initial={false}>
											{items.map(it => {
												const isThisEditing = it.id === editingId

												return (
													<motion.div
														key={it.id}
														initial={{ opacity: 0, y: -3 }}
														animate={{
															opacity: isThisEditing ? 0.35 : 1,
															y: 0,
														}}
														exit={{ opacity: 0, y: -3 }}
														transition={T_ITEM}
														style={
															isThisEditing
																? { pointerEvents: 'none' }
																: undefined
														}
													>
														<ModalLeftAdresCard item={it} onEdit={openEdit} />
													</motion.div>
												)
											})}
										</AnimatePresence>
									</div>
								)}

								{items.length === 0 && !adding && (
									<div className='w-full h-[30px] flex items-center justify-center text-[12px] text-black/50'>
										Адресов нет
									</div>
								)}

								{/* ФОРМА */}
								<AnimatePresence initial={false} mode='popLayout'>
									{adding && (
										<motion.div
											key='formWrap'
											initial={{ opacity: 0, y: -6 }}
											animate={{ opacity: 1, y: 0 }}
											exit={{ opacity: 0, y: -6 }}
											transition={T_WRAP}
											className='w-full'
											onClick={e => e.stopPropagation()}
										>
											<div className='w-full overflow-hidden'>
												<div className='w-full bg-white border border-[#EDF2F6] rounded-[2px] px-[10px] pb-[10px] flex flex-col gap-[8px]'>
													<div ref={formAnchorRef} />

													<div className='w-full flex items-center justify-between'>
														<p className='text-[14px] font-bold text-black'>
															{currentEditingItem
																? 'Изменение адреса'
																: 'Добавление адреса'}
														</p>

														<div className='flex items-center gap-[10px]'>
															<button
																type='button'
																title='Сохранить'
																onClick={e => {
																	e.stopPropagation()
																	saveLocal()
																}}
																className='group rounded-[2px] text-[#EDF2F6] hover:text-[#22B009] active:text-[#22B009]/30 transition-colors ease-in-out'
															>
																<YesFormIcon className='w-5 h-5 [&_.bg]:fill-current [&_.check]:stroke-[#22B009] group-hover:[&_.check]:stroke-white transition-colors ease-in-out cursor-pointer' />
															</button>

															<button
																type='button'
																title='Отмена'
																onClick={e => {
																	e.stopPropagation()
																	cancel()
																}}
																className='group rounded-[2px] text-[#EDF2F6] hover:text-[#E7464F] active:text-[#E7464F]/30 transition-colors ease-in-out'
															>
																<NoFormIcon className='w-5 h-5 [&_.bg]:fill-current [&_.cross]:fill-red-500 group-hover:[&_.cross]:fill-white transition-colors ease-in-out cursor-pointer' />
															</button>
														</div>
													</div>

													{/* Пилюля */}
													<div className='w-full bg-[#F4F7FB] border border-[#EDF2F6] rounded-[2px]'>
														<div className='w-full grid grid-cols-2 gap-[4px] p-[2px]'>
															<PillBtn
																active={placeType === 'salon'}
																onClick={() => setPlaceTypeLocal('salon')}
																pillId={pillId}
															>
																<SalonIcon />
																Салон
															</PillBtn>

															<PillBtn
																active={placeType === 'warehouse'}
																onClick={() => setPlaceTypeLocal('warehouse')}
																pillId={pillId}
															>
																<SkladIcon />
																Склад
															</PillBtn>
														</div>
													</div>

													<FloatingInput
														label='Город'
														value={form.city}
														onChange={v => setForm(s => ({ ...s, city: v }))}
													/>
													<FloatingInput
														label='Округ'
														value={form.district}
														onChange={v =>
															setForm(s => ({ ...s, district: v }))
														}
													/>
													<FloatingInput
														label='Адрес'
														value={form.address}
														onChange={v => setForm(s => ({ ...s, address: v }))}
													/>
													<FloatingInput
														label='Расположение'
														value={form.location}
														onChange={v =>
															setForm(s => ({ ...s, location: v }))
														}
													/>

													<div className='flex justify-center items-center truncate text-[10px] gap-[5px]'>
														Адрес входит в состав Московской области
														<DocCheckbox
															checked={form.inMoscowRegion}
															onToggle={() =>
																setForm(s => ({
																	...s,
																	inMoscowRegion: !s.inMoscowRegion,
																}))
															}
														/>
													</div>

													<FloatingInput
														label='Описание проезда'
														value={form.driveInfo}
														onChange={v =>
															setForm(s => ({ ...s, driveInfo: v }))
														}
													/>
												</div>
											</div>
										</motion.div>
									)}
								</AnimatePresence>

								{/* КНОПКА ДОБАВИТЬ */}
								<AnimatePresence initial={false} mode='popLayout'>
									{!adding && (
										<motion.button
											key='addBtn'
											type='button'
											initial={{ opacity: 0, y: -3 }}
											animate={{ opacity: 1, y: 0 }}
											exit={{ opacity: 0, y: -3 }}
											transition={T_BTN}
											className='w-full h-[30px] flex flex-row justify-center items-center text-black text-[14px] bg-[#EDF2F6] rounded-[2px] gap-2.5 hover:bg-[#7188F2] hover:text-white transition-colors ease-in-out cursor-pointer border-0 outline-none focus:outline-none focus:ring-0'
											onClick={e => {
												e.stopPropagation()
												openAdd()
											}}
										>
											<PlusLeft />
											<p>Добавть</p>
										</motion.button>
									)}
								</AnimatePresence>
							</div>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	)
}

export default ModalLeftAdres
