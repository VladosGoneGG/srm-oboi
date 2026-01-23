import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import MediIcon from '../../assets/svg/in-med.svg?react'

const ClientTypeModal = ({
	options = [
		'Салон',
		'Дизайн студия',
		'Дизайнер',
		'Стр.компания',
		'Комплектатор',
	],
	value,
	onChange,
	placeholder = 'Не выбран',
	label = 'Тип клиента',
	widthClass = 'w-[150px]',
	heightClass = 'h-[55px]',
}) => {
	const popoverId = useId()
	const rootRef = useRef(null)

	const [open, setOpen] = useState(false)
	const [local, setLocal] = useState(value ?? '')

	useEffect(() => {
		if (value === undefined) return
		setLocal(value ?? '')
	}, [value])

	useEffect(() => {
		if (!open) return
		const onPointerDown = e => {
			if (!rootRef.current) return
			if (!rootRef.current.contains(e.target)) setOpen(false)
		}
		window.addEventListener('pointerdown', onPointerDown)
		return () => window.removeEventListener('pointerdown', onPointerDown)
	}, [open])

	const select = v => {
		setLocal(v)
		onChange?.(v)
		setOpen(false)
	}

	return (
		<div ref={rootRef} className={`relative ${widthClass}`}>
			<button
				type='button'
				onClick={() => setOpen(v => !v)}
				aria-expanded={open}
				aria-controls={popoverId}
				className={[
					'relative w-full',
					heightClass,
					'bg-white',
					'border-2 border-[#C9D1F2]',
					'px-[10px] pt-[15px] pb-[15px]',
					'text-left cursor-pointer outline-none',
					'rounded-[5px]',
					// ✅ стык без “усиков”
					open ? 'rounded-b-[0px] border-b-0' : '',
				].join(' ')}
			>
				<span className='absolute top-[-8px] left-[12px] px-[6px] bg-white text-[12px] text-[#6B74A6]'>
					{label}
				</span>

				<div className='flex items-start justify-between gap-3'>
					<span className='text-[14px] leading-none text-[#343434] truncate'>
						{local || placeholder}
					</span>

					<motion.span
						className='inline-flex text-[#BEC5E8]'
						animate={open ? { rotate: 180 } : { rotate: 0 }}
						transition={{ duration: 0.16, ease: 'easeInOut' }}
					>
						<MediIcon />
					</motion.span>
				</div>
			</button>

			<AnimatePresence>
				{open && (
					<motion.div
						id={popoverId}
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.16, ease: 'easeInOut' }}
						className={[
							'absolute left-0 top-[100%] z-50 w-[150px] overflow-hidden bg-white',
							'border-2 border-[#C9D1F2] border-t-0', // ✅ без двойной линии сверху
							'rounded-b-[5px] rounded-t-[0px]', // ✅ верх без радиусов
						].join(' ')}
					>
						<ul className='flex flex-col gap-[5px] p-[6px]'>
							{options.map(opt => (
								<li key={opt}>
									<button
										type='button'
										onClick={() => select(opt)}
										className='w-full h-[30px] items-center flex flex-row pl-[5px] text-[14px] text-[#343434] border border-[#EDF2F6] hover:bg-[#7188F2] hover:text-white transition-colors cursor-pointer'
									>
										{opt}
									</button>
								</li>
							))}
						</ul>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	)
}

export default ClientTypeModal
