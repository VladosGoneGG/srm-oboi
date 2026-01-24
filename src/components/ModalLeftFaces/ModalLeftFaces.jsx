import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import EditIcon from '../../assets/svg/edit.svg?react'
import {
	default as MediAdr,
	default as MediF,
} from '../../assets/svg/in-med.svg?react'
import NoFormIcon from '../../assets/svg/noform.svg?react'
import PlusLeft from '../../assets/svg/pluse.svg?react'
import YesFormIcon from '../../assets/svg/yesform.svg?react'

import ModalLeftFacesCard from '../ModalLeftFacesCard/ModalLeftFacesCard'

const emptyForm = {
	name: '',
	inn: '',
	taxSystem: 'Без НДС', // по умолчанию как на скрине
}

const TAX_OPTIONS = ['Без НДС', 'УСН 6%', 'УСН 15%', 'НДС 20%']

const ModalLeftFaces = () => {
	const [open, setOpen] = useState(false)
	const [adding, setAdding] = useState(false)

	const [items, setItems] = useState([])
	const [editingId, setEditingId] = useState(null)

	const [form, setForm] = useState(emptyForm)
	const [clip, setClip] = useState(true)
	const formAnchorRef = useRef(null)
	const selectId = useId()

	const isEditing = editingId != null

	useEffect(() => {
		if (!open || !adding) return
		const el = formAnchorRef.current
		if (!el) return

		const raf1 = requestAnimationFrame(() => {
			const raf2 = requestAnimationFrame(() => {
				try {
					el.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
				} catch {
					el.scrollIntoView()
				}
			})
			return () => cancelAnimationFrame(raf2)
		})
		return () => cancelAnimationFrame(raf1)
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
		setForm({
			name: it.name ?? '',
			inn: it.inn ?? '',
			taxSystem: it.taxSystem ?? 'Без НДС',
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
				prev.map(x =>
					x.id === editingId
						? {
								...x,
								...form,
							}
						: x,
				),
			)
		} else {
			const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`
			setItems(prev => [...prev, { id, ...form }])
		}

		setAdding(false)
		setEditingId(null)
	}

	return (
		<div className='w-full flex flex-col rounded-[2px]'>
			{/* ШАПКА */}
			<div
				className='w-full h-[40px] px-[15px] bg-[#EDF2F6] flex flex-col justify-center rounded-[2px] cursor-pointer text-black hover:text-[#576BC7] transition-colors ease-in-out'
				onClick={() => {
					setOpen(v => !v)
					if (open) {
						setAdding(false)
						setEditingId(null)
					}
				}}
			>
				<div className='w-full flex justify-between items-center'>
					<p className='text-[16px] font-bold'>Юр. лица</p> <MediAdr />
				</div>
			</div>

			<AnimatePresence initial={false}>
				{open && (
					<motion.div
						key='faces'
						initial={{ height: 0, opacity: 0 }}
						animate={{ height: 'auto', opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						transition={{ duration: 0.2, ease: 'easeInOut' }}
						className={[
							'w-full',
							clip ? 'overflow-hidden' : 'overflow-visible',
						].join(' ')}
						onAnimationStart={() => setClip(true)}
						onAnimationComplete={() => setClip(false)}
					>
						<div className='w-full flex flex-col gap-[5px] mt-[5px] px-[5px]'>
							{/* КАРТОЧКИ (прячем редактируемую) */}
							{items.length > 0 && (
								<div className='w-full flex flex-col gap-[5px]'>
									{items
										.filter(it => it.id !== editingId)
										.map(it => (
											<ModalLeftFacesCard
												key={it.id}
												item={it}
												onEdit={startEdit}
											/>
										))}
								</div>
							)}

							{/* ФОРМА */}
							<AnimatePresence initial={false}>
								{adding && (
									<motion.div
										key='formWrap'
										initial={{ opacity: 0, y: -6 }}
										animate={{ opacity: 1, y: 0 }}
										exit={{ opacity: 0, y: -6 }}
										transition={{ duration: 0.18, ease: 'easeInOut' }}
										className='w-full bg-white border border-[#EDF2F6] rounded-[2px] px-[10px] pb-[10px] flex flex-col gap-[8px]'
										onClick={e => e.stopPropagation()}
									>
										<div ref={formAnchorRef} />

										{/* Заголовок + иконки */}
										<div className='w-full flex items-center justify-between'>
											<p className='text-[12px] font-bold text-black'>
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

										<SelectRow
											id={selectId}
											label='Налогообложение'
											value={form.taxSystem}
											options={TAX_OPTIONS}
											onChange={v => setForm(s => ({ ...s, taxSystem: v }))}
										/>
									</motion.div>
								)}
							</AnimatePresence>

							{/* КНОПКА ДОБАВИТЬ */}
							<button
								type='button'
								className='w-full h-[30px] flex flex-row justify-center items-center text-black text-[14px] bg-[#EDF2F6] rounded-[2px] gap-2.5 hover:bg-[#7188F2] hover:text-white transition-colors ease-in-out cursor-pointer border-0 outline-none focus:outline-none focus:ring-0'
								onClick={e => {
									e.stopPropagation()
									startAdd()
								}}
							>
								<PlusLeft />
								<p>Добавть</p>
							</button>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	)
}

/** Такой же FloatingInput, но добавил поддержку иконки справа (стили не ломаем) */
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

const SelectRow = ({ id, label, value, options, onChange }) => {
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
						? { top: -5, x: 6, y: -1, opacity: 1, scale: 1 }
						: { top: '50%', x: 0, y: '-50%', opacity: 1, scale: 1 }
				}
				transition={{ duration: 0.18, ease: 'easeInOut' }}
			>
				{label}
			</motion.span>

			<select
				id={id}
				value={value}
				onChange={e => onChange(e.target.value)}
				onFocus={() => setFocused(true)}
				onBlur={() => setFocused(false)}
				className={[
					'w-full h-[35px] px-[10px] pr-[30px] rounded-[2px] outline-none appearance-none',
					'border border-[#EDF2F6] hover:border-[#7188F2] hover:border-2 bg-white text-black text-[12px] transition-colors ease-in-out cursor-pointer',
				].join(' ')}
			>
				{options.map(opt => (
					<option key={opt} value={opt}>
						{opt}
					</option>
				))}
			</select>

			{/* маленькая стрелка как на макете */}
			<div className='absolute right-[10px] top-1/2 -translate-y-1/2 pointer-events-none'>
				<MediF />
			</div>
		</div>
	)
}

export default ModalLeftFaces
