import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Inlane from '../../assets/svg/in-med.svg?react'

import { setFilter } from '../../features/cards/cardsFiltersSlice'
import { useGetUsersQuery } from '../../features/users/usersApi'
import { selectManagerOptions } from '../../features/users/usersSelectors'

const Manager = ({
	placeholder = 'Менеджер',
	label = 'Менеджер',
	widthClass = 'w-[140px]',
}) => {
	const dispatch = useDispatch()

	useGetUsersQuery(undefined, {
		refetchOnMountOrArgChange: true,
		refetchOnFocus: false,
		refetchOnReconnect: false,
	})

	// ✅ options: string[]
	const options = useSelector(selectManagerOptions)

	// ✅ выбранный менеджер из фильтров
	const managerName = useSelector(s => s.cardsFilters.managerName)

	const popoverId = useId()
	const rootRef = useRef(null)

	const [open, setOpen] = useState(false)
	const [local, setLocal] = useState(managerName ?? '')

	useEffect(() => {
		setLocal(managerName ?? '')
	}, [managerName])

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
		const name = String(v ?? '').trim()
		setLocal(name)

		// ✅ фильтруем по имени (строке)
		dispatch(setFilter({ key: 'managerName', value: name }))

		// ✅ managerId не используем (на сервере его нет) — на всякий сбросим
		dispatch(setFilter({ key: 'managerId', value: null }))

		setOpen(false)
	}

	const reset = () => {
		setLocal('')
		dispatch(setFilter({ key: 'managerName', value: '' }))
		dispatch(setFilter({ key: 'managerId', value: null }))
		setOpen(false)
	}

	return (
		<div
			ref={rootRef}
			className='relative flex flex-col items-center justify-center pl-[6px]'
		>
			<p className='text-[10px] text-white relative bottom-[3px] font-semibold'>
				{label}
			</p>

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
					px-[10px]
				`}
			>
				<div className='flex h-full items-center justify-between gap-2'>
					<span
						className={`text-[11px] leading-none truncate ${
							local ? 'text-[#343434]' : 'text-[#BEC5E8]'
						}`}
					>
						{local || placeholder}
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
						initial={{ opacity: 0, y: -6, scale: 1 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: 0, scale: 1 }}
						transition={{ duration: 0.16 }}
						className={`
							absolute left-0 top-[10px] z-50
							w-[150px] 
							rounded-b-[10px] bg-[#576BC7]
							p-[5px]
						`}
					>
						<div className='rounded-[5px] bg-white pb-[4px]'>
							<div className='max-h-[250px] overflow-y-auto'>
								<ul className='flex flex-col px-[5px]'>
									{options.map(opt => (
										<li key={opt}>
											<button
												type='button'
												onClick={() => select(opt)}
												className='
													w-full text-left
													px-[5px] py-[7px] text-[#343434]
													text-[10px] leading-none
													hover:bg-[#7188F2] hover:text-white cursor-pointer
													transition-all duration-150 ease-in-out
												'
											>
												{opt}
											</button>
										</li>
									))}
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
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	)
}

export default Manager
