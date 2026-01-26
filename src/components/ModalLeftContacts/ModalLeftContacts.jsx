// ModalLeftContacts.jsx
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import EditIcon from '../../assets/svg/edit.svg?react'
import MediAdr from '../../assets/svg/in-med.svg?react'
import NoFormIcon from '../../assets/svg/noform.svg?react'
import PlusLeft from '../../assets/svg/pluse.svg?react'
import YesFormIcon from '../../assets/svg/yesform.svg?react'

import ModalLeftContactsCard from '../ModalLeftContactsCard/ModalLeftContactsCard'

import { toggleOpen } from '../../features/cardModal/contactsSlice'
import { makeSelectCardById } from '../../features/cards/cardSelectors'

// ✅ DRAFT (redux)
import {
	setItems as setDraftItems,
	upsertItem as upsertDraftItem,
} from '../../features/cardDraft/contactsDraftSlice'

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

const makeEmptyForm = () => ({
	fio: '',
	position: '',
	phone: '',
	email: '',
	role: 'ADMIN',
})

const makeId = () =>
	typeof crypto !== 'undefined' && crypto.randomUUID
		? `user:${crypto.randomUUID()}`
		: `user:${Date.now()}`

const buildItemsFromCard = card => {
	const arr = card?.settings?.users
	if (!Array.isArray(arr)) return []

	return arr.map((u, idx) => {
		const firstName = u?.firstName ?? ''
		const lastName = u?.lastName ?? ''
		const fio = [firstName, lastName].filter(Boolean).join(' ').trim()

		return {
			// ✅ стабильный локальный id
			id: `user:${idx}:${(u?.role ?? '').trim()}|${firstName.trim()}|${lastName.trim()}|${(u?.phone ?? '').trim()}|${(u?.email ?? '').trim()}`,
			fio,
			position: u?.role ?? '',
			role: u?.role ?? 'ADMIN',
			phone: u?.phone ?? '',
			email: u?.email ?? '',
		}
	})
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

const ModalLeftContacts = () => {
	const dispatch = useDispatch()

	// ✅ cardId из модалки
	const cardId = useSelector(s => s.cardModal.cardId)

	// ✅ card из RTKQ cache
	const selectCard = useMemo(
		() => (cardId != null ? makeSelectCardById(cardId) : null),
		[cardId],
	)
	const card = useSelector(state => (selectCard ? selectCard(state) : null))

	// ✅ open — из redux UI
	const open = useSelector(s => s.cardContacts.open)

	// ✅ items теперь из DRAFT
	const items = useSelector(s => s.cardDraftContacts.items)

	// ✅ локально только UI формы
	const [adding, setAdding] = useState(false)
	const [editingId, setEditingId] = useState(null)
	const [form, setForm] = useState(makeEmptyForm())

	const formAnchorRef = useRef(null)
	const [clip, setClip] = useState(true)

	const isEditing = editingId != null
	const currentEditingItem = useMemo(
		() => items.find(x => x.id === editingId) || null,
		[items, editingId],
	)

	// ✅ при смене card — кладём users в draft
	useEffect(() => {
		dispatch(setDraftItems(buildItemsFromCard(card)))

		setAdding(false)
		setEditingId(null)
		setForm(makeEmptyForm())
	}, [card?.id, dispatch])

	// ✅ скролл к форме (форма теперь под карточкой)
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
		setForm(makeEmptyForm())
	}

	const openEdit = item => {
		setAdding(true)
		setEditingId(item.id)
		setForm({
			fio: item.fio ?? '',
			position: item.position ?? '',
			phone: item.phone ?? '',
			email: item.email ?? '',
			role: item.role ?? 'ADMIN',
		})
	}

	const closeForm = () => {
		setAdding(false)
		setEditingId(null)
		setForm(makeEmptyForm())
	}

	const saveLocal = () => {
		const nextItem = {
			fio: form.fio ?? '',
			position: form.position ?? '',
			phone: form.phone ?? '',
			email: form.email ?? '',
			role: form.role ?? 'ADMIN',
		}

		// ✅ пишем в draft
		dispatch(
			upsertDraftItem({
				id: isEditing ? editingId : makeId(),
				...nextItem,
			}),
		)

		// ✅ закрываем без “пустоты”
		closeForm()
	}

	// ✅ единый блок формы: вставляем под карточку при edit, иначе в конец при add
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
								{currentEditingItem
									? 'Изменение контакта'
									: 'Добавление контакта'}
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

						<FloatingInput
							label='ФИО'
							value={form.fio}
							onChange={v => setForm(s => ({ ...s, fio: v }))}
							rightIcon={<EditIcon />}
						/>
						<FloatingInput
							label='Должность'
							value={form.position}
							onChange={v => setForm(s => ({ ...s, position: v }))}
							rightIcon={<EditIcon />}
						/>
						<FloatingInput
							label='Телефон'
							value={form.phone}
							onChange={v => setForm(s => ({ ...s, phone: v }))}
							rightIcon={<EditIcon />}
						/>
						<FloatingInput
							label='Почта'
							value={form.email}
							onChange={v => setForm(s => ({ ...s, email: v }))}
							rightIcon={<EditIcon />}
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
				<p className='text-[16px] font-bold'>Контакты</p>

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
						key='contacts'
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
								{/* СПИСОК КАРТОЧЕК + форма под редактируемой */}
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
															<ModalLeftContactsCard
																item={it}
																onEdit={openEdit}
															/>
														</motion.div>

														{/* ✅ форма появляется прямо под карточкой */}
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
										Контактов нет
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

export default ModalLeftContacts
