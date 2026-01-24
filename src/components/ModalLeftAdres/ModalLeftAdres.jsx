import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import MediAdr from '../../assets/svg/in-med.svg?react'
import NoFormIcon from '../../assets/svg/noform.svg?react'
import PlusLeft from '../../assets/svg/pluse.svg?react'
import SalonIcon from '../../assets/svg/salon.svg?react'
import SkladIcon from '../../assets/svg/sklad.svg?react'
import YesFormIcon from '../../assets/svg/yesform.svg?react'
import DocCheckbox from '../DocCheckbox/DocCheckbox'
import ModalLeftAdresCard from '../ModalLeftAdresCard/ModalLeftAdresCard'

const emptyForm = {
	city: '',
	district: '',
	address: '',
	location: '',
	driveInfo: '',
	inMoscowRegion: false,
}

const ModalLeftAdres = () => {
	const [open, setOpen] = useState(false)
	const [adding, setAdding] = useState(false)

	const [items, setItems] = useState([]) // список карточек
	const [editingId, setEditingId] = useState(null) // null -> add, иначе edit

	const [placeType, setPlaceType] = useState('salon') // 'salon' | 'warehouse'
	const pillId = useId()
	const formAnchorRef = useRef(null)

	const [form, setForm] = useState(emptyForm)
	const [clip, setClip] = useState(true)

	const isEditing = editingId != null

	const currentEditingItem = useMemo(
		() => items.find(x => x.id === editingId) || null,
		[items, editingId],
	)

	// автоскролл к форме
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
		setPlaceType('salon')
		setAdding(true)
	}

	const startEdit = id => {
		const it = items.find(x => x.id === id)
		if (!it) return
		setEditingId(id)
		setForm({
			city: it.city ?? '',
			district: it.district ?? '',
			address: it.address ?? '',
			location: it.location ?? '',
			driveInfo: it.driveInfo ?? '',
			inMoscowRegion: !!it.inMoscowRegion,
		})
		setPlaceType(it.placeType ?? 'salon')
		setAdding(true)
	}

	const cancelForm = () => {
		setAdding(false)
		setEditingId(null)
	}

	const saveForm = () => {
		// базовая валидация по желанию — сейчас просто сохраняем как есть
		if (isEditing) {
			setItems(prev =>
				prev.map(x =>
					x.id === editingId
						? {
								...x,
								...form,
								placeType,
							}
						: x,
				),
			)
		} else {
			const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`
			setItems(prev => [
				...prev,
				{
					id,
					...form,
					placeType,
				},
			])
		}

		setAdding(false)
		setEditingId(null)
	}

	return (
		<div className='w-full flex flex-col rounded-[2px]'>
			{/* ШАПКА */}
			<div
				className='w-full h-[40px] px-[15px] bg-[#EDF2F6] flex items-center justify-between rounded-[2px] cursor-pointer text-black hover:text-[#576BC7] transition-colors ease-in-out'
				onClick={() => {
					setOpen(v => !v)
					if (open) {
						setAdding(false)
						setEditingId(null)
					}
				}}
			>
				<p className='text-[16px] font-bold'>Адреса</p>

				<motion.span
					initial={false}
					animate={{ rotate: open ? 180 : 0 }}
					transition={{ duration: 0.18, ease: 'easeInOut' }}
					className='inline-flex'
				>
					<MediAdr />
				</motion.span>
			</div>

			<AnimatePresence initial={false}>
				{open && (
					<motion.div
						key='addresses'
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
							{/* СПИСОК КАРТОЧЕК */}
							{items.length > 0 && (
								<div className='w-full flex flex-col gap-[5px]'>
									{items
										.filter(it => it.id !== editingId) // ✅ скрываем ту, что редактируем
										.map(it => (
											<ModalLeftAdresCard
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
											<p className='text-[14px] font-bold text-black'>
												Изменение адреса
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

										{/* Пилюля */}
										<div className='w-full bg-[#F4F7FB] border border-[#EDF2F6] rounded-[2px]'>
											<div className='w-full grid grid-cols-2 gap-[4px] p-[2px]'>
												<PillBtn
													active={placeType === 'salon'}
													onClick={() => setPlaceType('salon')}
													pillId={pillId}
												>
													<SalonIcon />
													Салон
												</PillBtn>

												<PillBtn
													active={placeType === 'warehouse'}
													onClick={() => setPlaceType('warehouse')}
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
									</motion.div>
								)}
							</AnimatePresence>

							{/* КНОПКА ДОБАВИТЬ (всегда снизу) */}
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
					transition={{ type: 'spring', stiffness: 520, damping: 36 }}
					className='absolute inset-0 rounded-[2px] bg-white border border-[#EDF2F6]'
				/>
			)}
			<span className='relative z-10 flex items-center gap-[10px]'>
				{children}
			</span>
		</button>
	)
}

// Оставил твой FloatingInput как есть (без изменений стилей)
const FloatingInput = ({ label, value, onChange }) => {
	const [focused, setFocused] = useState(false)
	const active = focused || (value ?? '').length > 0

	return (
		<div className='w-full relative'>
			<motion.span
				className={[
					'absolute left-[10px] px-[4px] select-none pointer-events-none',
					active
						? 'bg-white text-[#7188F2] text-[8px]'
						: 'bg-transparent text-[#7188F2]/50 text-[12px] ',
				].join(' ')}
				initial={false}
				animate={
					active
						? { top: 0, x: -4, y: -5, opacity: 1, scale: 1 }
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
					'w-full h-[35px] px-[10px] rounded-[2px] outline-none',
					'border border-[#EDF2F6] hover:border-[#7188F2] hover:border-2 bg-white text-black text-[12px] transition-colors ease-in-out',
				].join(' ')}
			/>
		</div>
	)
}

export default ModalLeftAdres
