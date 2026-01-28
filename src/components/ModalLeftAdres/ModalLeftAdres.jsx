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

// ✅ синхронизация с draft-store (алиасы, чтобы не конфликтовать с локальным setItems)
import {
	setItems as setDraftItems,
	upsertItem as upsertDraftItem,
} from '../../features/cardDraft/addressesDraftSlice'

const EASE_SOFT = [0.22, 1, 0.36, 1]
const EASE_CLOSE = [0.4, 0, 1, 1]

const T_ACCORDION_OPEN = { duration: 0.42, ease: EASE_SOFT }
const T_ACCORDION_CLOSE = { duration: 0.22, ease: EASE_CLOSE }

const T_ITEM = { duration: 0.36, ease: EASE_SOFT }
const T_BTN = { duration: 0.34, ease: EASE_SOFT }
const T_ICON = { duration: 0.35, ease: EASE_SOFT }

// форма: мягко открываем, быстро закрываем (без пустоты)
const T_FORM_IN = { duration: 0.34, ease: EASE_SOFT }
const T_FORM_OUT = { duration: 0.22, ease: EASE_CLOSE }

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
		id: `addr:${idx}:${(a?.city ?? '').trim()}|${(a?.street ?? '').trim()}|${(a?.building ?? '').trim()}|${(a?.comment ?? '').trim()}`,
		city: a?.city ?? '',
		district: a?.district ?? '',
		address: a?.street ?? '', // 👈 улица/адрес строкой как у тебя в форме
		building: a?.building ?? '', // ✅ вот это важно
		location: a?.location ?? '',
		driveInfo: a?.comment ?? '',
		inMoscowRegion: false,
		placeType: (a?.building ?? '') === 'Склад' ? 'warehouse' : 'salon', // ✅ чтобы пилюля понимала что выбрано
	}))
}

// ✅ чтобы не было лишних setState/dispatch по кругу
const sameItems = (a, b) => {
	if (a === b) return true
	if (!Array.isArray(a) || !Array.isArray(b)) return false
	if (a.length !== b.length) return false
	for (let i = 0; i < a.length; i++) {
		const x = a[i]
		const y = b[i]
		if (!x || !y) return false
		if (
			x.id !== y.id ||
			x.city !== y.city ||
			x.district !== y.district ||
			x.address !== y.address ||
			x.building !== y.building ||
			x.location !== y.location ||
			x.driveInfo !== y.driveInfo ||
			!!x.inMoscowRegion !== !!y.inMoscowRegion ||
			x.placeType !== y.placeType
		) {
			return false
		}
	}
	return true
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

	const cardId = useSelector(s => s.cardModal.cardId)

	const selectCard = useMemo(
		() => (cardId != null ? makeSelectCardById(cardId) : null),
		[cardId],
	)
	const card = useSelector(state => (selectCard ? selectCard(state) : null))

	const open = useSelector(s => s.cardAddresses.open)

	// draft для текущей карточки
	const draftItems = useSelector(s =>
		cardId ? s.cardDraftAddresses?.byCardId?.[cardId] : undefined,
	)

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

	// ✅ при смене карточки синхронизируем и локально, и в draft-store (без циклов и без стираний)
	useEffect(() => {
		if (!cardId) return
		if (!card) return // карточка ещё не загрузилась — ничего не трогаем

		const hasDraft = Array.isArray(draftItems) && draftItems.length > 0

		if (hasDraft) {
			// берём draft, но не делаем лишний setState
			setItems(prev => (sameItems(prev, draftItems) ? prev : draftItems))
		} else {
			const next = buildItemsFromCard(card)

			setItems(prev => (sameItems(prev, next) ? prev : next))

			// инициализируем draft только если он реально отличается от того, что уже лежит
			const current = Array.isArray(draftItems) ? draftItems : []
			if (!sameItems(current, next)) {
				dispatch(setDraftItems({ cardId, items: next }))
			}
		}

		// сброс формы (один раз на смену cardId/card)
		setAdding(false)
		setEditingId(null)
		setPlaceTypeLocal('salon')
		setForm(makeEmptyForm())
	}, [cardId, card, dispatch]) // ⚠️ draftItems НЕ в deps, иначе можно зациклиться

	// ✅ если draft меняется (например, сохранение/редактирование) — подтягиваем в локальный items
	useEffect(() => {
		if (!cardId) return
		if (!Array.isArray(draftItems)) return
		setItems(prev => (sameItems(prev, draftItems) ? prev : draftItems))
	}, [cardId, draftItems])

	// ✅ скролл к форме
	useEffect(() => {
		if (!open || !adding) return
		formAnchorRef.current?.scrollIntoView({
			behavior: 'smooth',
			block: 'nearest',
		})
	}, [open, adding, editingId])

	const openAdd = () => {
		setAdding(true)
		setEditingId(null)
		setPlaceTypeLocal('salon')
		setForm(makeEmptyForm())
	}

	const openEdit = item => {
		setAdding(true)
		setEditingId(item.id)
		setPlaceTypeLocal(item.building === 'Склад' ? 'warehouse' : 'salon')
		setForm({
			city: item.city ?? '',
			district: item.district ?? '',
			address: item.address ?? '',
			location: item.location ?? '',
			driveInfo: item.driveInfo ?? '',
			inMoscowRegion: !!item.inMoscowRegion,
		})
	}

	const closeForm = () => {
		setAdding(false)
		setEditingId(null)
		setPlaceTypeLocal('salon')
		setForm(makeEmptyForm())
	}

	const saveLocal = () => {
		if (!cardId) return
		const buildingLabel = placeType === 'warehouse' ? 'Склад' : 'Салон'
		const nextItem = {
			city: form.city ?? '',
			district: form.district ?? '',
			address: form.address ?? '',
			building: buildingLabel,
			location: form.location ?? '',
			driveInfo: form.driveInfo ?? '',
			inMoscowRegion: !!form.inMoscowRegion,
			placeType,
		}

		if (isEditing) {
			setItems(prev =>
				prev.map(x => (x.id === editingId ? { ...x, ...nextItem } : x)),
			)

			// ✅ draft-store
			dispatch(
				upsertDraftItem({ cardId, item: { id: editingId, ...nextItem } }),
			)
		} else {
			const id =
				typeof crypto !== 'undefined' && crypto.randomUUID
					? `addr:${crypto.randomUUID()}`
					: `addr:${Date.now()}`

			setItems(prev => [...prev, { id, ...nextItem }])

			// ✅ draft-store
			dispatch(upsertDraftItem({ cardId, item: { id, ...nextItem } }))
		}

		closeForm()
	}

	const FormBlock = (
		<AnimatePresence initial={false}>
			{adding && (
				<motion.div
					key={isEditing ? `form-edit-${editingId}` : 'form-add'}
					initial={{ height: 0, opacity: 0 }}
					animate={{ height: 'auto', opacity: 1, transition: T_FORM_IN }}
					exit={{ height: 0, opacity: 0, transition: T_FORM_OUT }}
					className='w-full overflow-hidden'
					onClick={e => e.stopPropagation()}
				>
					<div className='w-full bg-white border border-[#EDF2F6] rounded-[2px] px-[10px] pb-[10px] flex flex-col gap-[8px]'>
						<div ref={formAnchorRef} />

						<div className='w-full flex items-center justify-between'>
							<p className='text-[14px] font-bold text-black'>
								{currentEditingItem ? 'Изменение адреса' : 'Добавление адреса'}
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
										closeForm()
									}}
									className='group rounded-[2px] text-[#EDF2F6] hover:text-[#E7464F] active:text-[#E7464F]/30 transition-colors ease-in-out'
								>
									<NoFormIcon className='w-5 h-5 [&_.bg]:fill-current [&_.cross]:fill-red-500 group-hover:[&_.cross]:fill-white transition-colors ease-in-out cursor-pointer' />
								</button>
							</div>
						</div>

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
							onChange={v => setForm(s => ({ ...s, district: v }))}
						/>
						<FloatingInput
							label='Адрес'
							value={form.address}
							onChange={v => setForm(s => ({ ...s, address: v }))}
						/>
						<FloatingInput
							label='Расположение'
							value={form.location}
							onChange={v => setForm(s => ({ ...s, location: v }))}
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
							onChange={v => setForm(s => ({ ...s, driveInfo: v }))}
						/>
					</div>
				</motion.div>
			)}
		</AnimatePresence>
	)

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
								{items.length > 0 && (
									<div className='w-full flex flex-col gap-[5px]'>
										<AnimatePresence initial={false}>
											{items.map(it => {
												const isThisEditing = adding && it.id === editingId

												return (
													<div
														key={it.id}
														className='w-full flex flex-col gap-[5px]'
													>
														<motion.div
															initial={{ opacity: 0, y: -3 }}
															animate={{
																opacity: isThisEditing ? 0.35 : 1,
																y: 0,
															}}
															exit={{ opacity: 0, y: -3 }}
															transition={T_ITEM}
														>
															<ModalLeftAdresCard item={it} onEdit={openEdit} />
														</motion.div>

														{isThisEditing && FormBlock}
													</div>
												)
											})}
										</AnimatePresence>

										{adding && !isEditing && FormBlock}
									</div>
								)}

								{items.length === 0 && !adding && (
									<div className='w-full h-[30px] flex items-center justify-center text-[12px] text-black/50'>
										Адресов нет
									</div>
								)}

								{items.length === 0 && adding && FormBlock}

								<AnimatePresence initial={false}>
									{!adding && (
										<motion.button
											key='addBtn'
											type='button'
											initial={{ opacity: 0, y: -3 }}
											animate={{ opacity: 1, y: 0 }}
											exit={{ opacity: 0, y: -3, transition: { duration: 0 } }} // ✅ исчезает сразу
											transition={T_BTN} // ✅ появление остаётся плавным
											className='w-full h-[30px] flex flex-row justify-center items-center text-black text-[14px] bg-[#EDF2F6] rounded-[2px] gap-2.5 hover:bg-[#7188F2] hover:text-white transition-colors ease-in-out cursor-pointer border-0 outline-none focus:outline-none focus:ring-0'
											onClick={e => {
												e.stopPropagation()
												openAdd() // или startAdd()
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
