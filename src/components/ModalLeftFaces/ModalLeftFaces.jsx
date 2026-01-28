// ModalLeftFaces.jsx
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import EditIcon from '../../assets/svg/edit.svg?react'
import {
	default as MediAdr,
	default as MediF,
} from '../../assets/svg/in-med.svg?react'
import NoFormIcon from '../../assets/svg/noform.svg?react'
import PlusLeft from '../../assets/svg/pluse.svg?react'
import YesFormIcon from '../../assets/svg/yesform.svg?react'

import ModalLeftFacesCard from '../ModalLeftFacesCard/ModalLeftFacesCard'
import TaxSelect from '../TaxSelect/TaxSelect'

import { toggleOpen } from '../../features/cardModal/facesSlice'
import { makeSelectCardById } from '../../features/cards/cardSelectors'

// ✅ DRAFT (redux) — byCardId
import {
	setItems as setDraftItems,
	upsertItem as upsertDraftItem,
} from '../../features/cardDraft/facesDraftSlice'

const EMPTY_ARR = [] // ✅ важно: стабильная ссылка для useSelector

const emptyForm = {
	name: '',
	inn: '',
	taxSystem: 'Без НДС',
}

const TAX_OPTIONS = ['Без НДС', 'УСН 6%', 'УСН 15%', 'НДС 20%']

const EASE_SOFT = [0.22, 1, 0.36, 1]
const EASE_CLOSE = [0.4, 0, 1, 1]

const T_ACCORDION_OPEN = { duration: 0.42, ease: EASE_SOFT }
const T_ACCORDION_CLOSE = { duration: 0.22, ease: EASE_CLOSE }

const T_ITEM = { duration: 0.36, ease: EASE_SOFT }
const T_BTN = { duration: 0.34, ease: EASE_SOFT }
const T_ICON = { duration: 0.35, ease: EASE_SOFT }

// форма: мягко открываем, быстро закрываем (без “пустоты”)
const T_FORM_IN = { duration: 0.34, ease: EASE_SOFT }
const T_FORM_OUT = { duration: 0.22, ease: EASE_CLOSE }

const makeId = () =>
	typeof crypto !== 'undefined' && crypto.randomUUID
		? `cg:${crypto.randomUUID()}`
		: `cg:${Date.now()}`

const buildItemsFromCard = card => {
	const arr = card?.settings?.contragents
	if (!Array.isArray(arr)) return EMPTY_ARR

	return arr.map((c, idx) => ({
		// ✅ стабильный локальный id
		id: `cg:${idx}:${(c?.uid ?? '').trim()}|${(c?.name ?? '').trim()}|${(c?.inn ?? '').trim()}|${(c?.kpp ?? '').trim()}`,
		uid: c?.uid ?? '',
		name: c?.name ?? '',
		inn: c?.inn ?? '',
		kpp: c?.kpp ?? '',
		taxSystem: c?.taxSystem ?? 'Без НДС',
	}))
}

/** FloatingInput — стиль 1в1 */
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
						? { top: 0, x: 6, y: -5, opacity: 1, scale: 1 }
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

const ModalLeftFaces = () => {
	const dispatch = useDispatch()

	// ✅ open — из redux slice
	const open = useSelector(s => s.cardFaces.open)

	// ✅ cardId из модалки + нормализация
	const rawCardId = useSelector(s => s.cardModal.cardId)
	const cardId = useMemo(() => {
		if (rawCardId == null) return null
		const n = Number(rawCardId)
		return Number.isFinite(n) ? n : null
	}, [rawCardId])

	// ✅ items теперь из DRAFT byCardId (без новых [] каждый рендер)
	const items = useSelector(s => {
		if (!cardId) return EMPTY_ARR
		return s.cardDraftFaces?.byCardId?.[cardId] ?? EMPTY_ARR
	})

	// ✅ UI формы — локально
	const [adding, setAdding] = useState(false)
	const [editingId, setEditingId] = useState(null)

	const [form, setForm] = useState(emptyForm)
	const formAnchorRef = useRef(null)
	const [clip, setClip] = useState(true)

	const isEditing = editingId != null

	// ✅ card по id
	const selectCard = useMemo(
		() => (cardId != null ? makeSelectCardById(cardId) : null),
		[cardId],
	)
	const card = useSelector(state => (selectCard ? selectCard(state) : null))

	// ✅ при смене card — кладём contragents в draft (НО не затираем, если draft уже есть)
	useEffect(() => {
		if (!cardId) return
		if (!card) return

		// если draft уже есть — не перезатираем с сервера
		const hasDraft = Array.isArray(items) && items.length > 0
		if (!hasDraft) {
			dispatch(setDraftItems({ cardId, items: buildItemsFromCard(card) }))
		}

		setAdding(false)
		setEditingId(null)
		setForm(emptyForm)
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [card?.id, cardId, dispatch]) // ⚠️ items НЕ добавляем, чтобы не зациклиться

	// ✅ при закрытии аккордеона — сброс UI (draft не трогаем)
	useEffect(() => {
		if (open) return
		setAdding(false)
		setEditingId(null)
		setForm(emptyForm)
	}, [open])

	// скролл к форме
	useEffect(() => {
		if (!open || !adding) return
		formAnchorRef.current?.scrollIntoView({
			behavior: 'smooth',
			block: 'nearest',
		})
	}, [open, adding, editingId])

	const startAdd = () => {
		setEditingId(null)
		setForm(emptyForm)
		setAdding(true)
	}

	const startEdit = item => {
		if (!item) return
		setEditingId(item.id)
		setForm({
			name: item.name ?? '',
			inn: item.inn ?? '',
			taxSystem: item.taxSystem ?? 'Без НДС',
		})
		setAdding(true)
	}

	const closeForm = () => {
		setAdding(false)
		setEditingId(null)
		setForm(emptyForm)
	}

	const saveForm = () => {
		if (!cardId) return

		const prev = isEditing ? items.find(x => x.id === editingId) : null

		// ✅ пишем в draft (edit/add одинаково)
		dispatch(
			upsertDraftItem({
				cardId,
				item: {
					id: isEditing ? editingId : makeId(),
					uid: isEditing ? (prev?.uid ?? '') : '',
					kpp: isEditing ? (prev?.kpp ?? '') : '',
					name: form.name ?? '',
					inn: form.inn ?? '',
					taxSystem: form.taxSystem ?? 'Без НДС',
				},
			}),
		)

		// ✅ закрываем без “пустоты”
		closeForm()
	}

	// ✅ единый блок формы: под карточкой при edit, в конец при add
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
							<p className='text-[12px] font-bold text-black'>
								{isEditing ? 'Изменение юр.лица' : 'Добавление юр.лица'}
							</p>

							<div className='flex items-center gap-[10px]'>
								<button
									type='button'
									title='Сохранить'
									onClick={e => {
										e.stopPropagation()
										saveForm()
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

						<FloatingInput
							label='Название'
							value={form.name}
							onChange={v => setForm(s => ({ ...s, name: v }))}
							rightIcon={<EditIcon />}
						/>

						<FloatingInput
							label='ИНН'
							value={form.inn}
							onChange={v => setForm(s => ({ ...s, inn: v }))}
							rightIcon={<EditIcon />}
						/>

						<TaxSelect
							label='Налогообложение'
							value={form.taxSystem}
							options={TAX_OPTIONS}
							onChange={v => setForm(s => ({ ...s, taxSystem: v }))}
							rightIcon={<MediF />}
						/>
					</div>
				</motion.div>
			)}
		</AnimatePresence>
	)

	return (
		<div className='w-full flex flex-col rounded-[2px]'>
			{/* ШАПКА */}
			<div
				className='w-full h-[40px] px-[15px] bg-[#EDF2F6] flex flex-col justify-center rounded-[2px] cursor-pointer text-black hover:text-[#576BC7] transition-colors ease-in-out'
				onClick={() => {
					setClip(true)
					dispatch(toggleOpen())
				}}
			>
				<div className='w-full flex justify-between items-center'>
					<p className='text-[16px] font-bold'>Юр. лица</p>

					<motion.span
						className='inline-flex'
						initial={false}
						animate={{
							rotate: open ? 180 : 0,
							color: open ? '#7188F2' : '#343434',
						}}
						transition={T_ICON}
					>
						<MediAdr />
					</motion.span>
				</div>
			</div>

			<AnimatePresence initial={false} onExitComplete={() => setClip(false)}>
				{open && (
					<motion.div
						key='faces'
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
								{/* КАРТОЧКИ + форма под редактируемой */}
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
															<ModalLeftFacesCard
																item={it}
																onEdit={startEdit}
															/>
														</motion.div>

														{/* ✅ форма прямо под карточкой */}
														{isThisEditing && FormBlock}
													</div>
												)
											})}
										</AnimatePresence>

										{/* ✅ add-форма если НЕ редактируем конкретную карточку */}
										{adding && !isEditing && FormBlock}
									</div>
								)}

								{items.length === 0 && !adding && (
									<div className='w-full h-[30px] flex items-center justify-center text-[12px] text-black/50'>
										Юр. лиц нет
									</div>
								)}

								{/* если список пуст — форма add показывается тут */}
								{items.length === 0 && adding && FormBlock}

								{/* КНОПКА ДОБАВИТЬ */}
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

export default ModalLeftFaces
