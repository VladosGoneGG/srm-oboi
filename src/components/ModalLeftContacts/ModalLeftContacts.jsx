import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import EditIcon from '../../assets/svg/edit.svg?react'
import MediAdr from '../../assets/svg/in-med.svg?react'
import NoFormIcon from '../../assets/svg/noform.svg?react'
import PlusLeft from '../../assets/svg/pluse.svg?react'
import YesFormIcon from '../../assets/svg/yesform.svg?react'

import ModalLeftContactsCard from '../ModalLeftContactsCard/ModalLeftContactsCard'

const emptyForm = {
	fio: '',
	position: '',
	phone: '',
	email: '',
}

// ✅ ВЫНЕСЕН ВНЕ ModalLeftContacts (иначе ремоунт инпутов и проблемы с вводом)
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
				transition={{ duration: 0.18, ease: 'easeInOut' }}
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
	const [open, setOpen] = useState(false)
	const [adding, setAdding] = useState(false)

	const [items, setItems] = useState([])
	const [editingId, setEditingId] = useState(null)

	const [form, setForm] = useState(emptyForm)
	const [clip, setClip] = useState(true)
	const formAnchorRef = useRef(null)

	const isEditing = editingId != null

	useEffect(() => {
		if (!open || !adding) return
		formAnchorRef.current?.scrollIntoView({
			behavior: 'smooth',
			block: 'nearest',
		})
	}, [open, adding])

	const startAdd = () => {
		setEditingId(null)
		setForm(emptyForm)
		setAdding(true)
	}

	const startEdit = id => {
		const it = items.find(x => x.id === id)
		if (!it) return
		setEditingId(id)

		// ✅ берём только поля формы (чтобы не тянуть id внутрь form)
		setForm({
			fio: it.fio ?? '',
			position: it.position ?? '',
			phone: it.phone ?? '',
			email: it.email ?? '',
		})

		setAdding(true)
	}

	const cancelForm = () => {
		setAdding(false)
		setEditingId(null)
	}

	const saveForm = () => {
		if (isEditing) {
			setItems(prev =>
				prev.map(x => (x.id === editingId ? { ...x, ...form } : x)),
			)
		} else {
			setItems(prev => [...prev, { id: crypto.randomUUID(), ...form }])
		}
		setAdding(false)
		setEditingId(null)
	}

	return (
		<div className='w-full flex flex-col rounded-[2px]'>
			{/* ШАПКА */}
			<div
				className='w-full h-[40px] px-[15px] bg-[#EDF2F6] flex justify-between items-center rounded-[2px] cursor-pointer text-black hover:text-[#576BC7] transition-colors'
				onClick={() => {
					setOpen(v => !v)
					if (open) cancelForm()
				}}
			>
				<p className='text-[16px] font-bold'>Контакты</p>
				<MediAdr />
			</div>

			<AnimatePresence initial={false}>
				{open && (
					<motion.div
						initial={{ height: 0, opacity: 0 }}
						animate={{ height: 'auto', opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						transition={{ duration: 0.2 }}
						className={clip ? 'overflow-hidden' : 'overflow-visible'}
						onAnimationStart={() => setClip(true)}
						onAnimationComplete={() => setClip(false)}
					>
						<div className='w-full flex flex-col gap-[5px] mt-[5px] px-[5px]'>
							{/* КАРТОЧКИ */}
							{items
								.filter(it => it.id !== editingId)
								.map(it => (
									<ModalLeftContactsCard
										key={it.id}
										item={it}
										onEdit={startEdit}
									/>
								))}

							{/* ФОРМА */}
							<AnimatePresence initial={false}>
								{adding && (
									<motion.div
										initial={{ opacity: 0, y: -6 }}
										animate={{ opacity: 1, y: 0 }}
										exit={{ opacity: 0, y: -6 }}
										className='w-full bg-white border border-[#EDF2F6] rounded-[2px] px-[10px] pb-[10px] flex flex-col gap-[8px]'
										onClick={e => e.stopPropagation()}
									>
										<div ref={formAnchorRef} />

										{/* Заголовок + иконки */}
										<div className='flex justify-between items-center'>
											<p className='text-[12px] font-bold'>
												Изменение контакта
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
														cancelForm()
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
									</motion.div>
								)}
							</AnimatePresence>

							{/* КНОПКА */}
							<button
								type='button'
								className='w-full h-[30px] bg-[#EDF2F6] rounded-[2px] flex justify-center items-center gap-2 hover:bg-[#7188F2] hover:text-white transition'
								onClick={e => {
									e.stopPropagation()
									startAdd()
								}}
							>
								<PlusLeft />
								Добавть
							</button>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	)
}

export default ModalLeftContacts
