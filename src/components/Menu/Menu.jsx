import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { setFilter } from '../../features/cards/cardsFiltersSlice'

import Cube from '../../assets/svg/cube.svg?react'
import Loopa from '../../assets/svg/loopa.svg?react'
import MenuList from '../MenuList/MenuList'

const CLOSED_W = 95
const MENU_W = 150
const OPEN_W = 360
const INPUT_ID = 'menu-search-input'
const DROPDOWN_H = 542

const EASE = 'easeInOut'
const DUR = 0.28

const Menu = () => {
	const dispatch = useDispatch()
	const [query, setQuery] = useState('')

	const [open, setOpen] = useState(false) // поиск
	const [menuOpen, setMenuOpen] = useState(false) // режим "меню" (верхняя плашка)
	const [dropdownOpen, setDropdownOpen] = useState(false) // раскрытие списка вниз

	useEffect(() => {
		const t = setTimeout(() => {
			dispatch(setFilter({ key: 'search', value: query }))
		}, 200)
		return () => clearTimeout(t)
	}, [query, dispatch])

	useEffect(() => {
		if (!open) return
		requestAnimationFrame(() => {
			document.getElementById(INPUT_ID)?.focus()
		})
	}, [open])

	// ESC
	useEffect(() => {
		const onKey = e => {
			if (e.key === 'Escape') closeMenuSmooth()
		}
		window.addEventListener('keydown', onKey)
		return () => window.removeEventListener('keydown', onKey)
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [dropdownOpen, menuOpen])

	const wantsMenu = menuOpen && !open
	const width = open ? OPEN_W : wantsMenu ? MENU_W : CLOSED_W

	const closeMenuSmooth = () => {
		// 1) сначала закрываем список (анимация вверх)
		if (dropdownOpen) {
			setDropdownOpen(false)
			return
		}
		// 2) потом схлопываем верх обратно (вернется куб/лупа)
		setMenuOpen(false)
	}

	return (
		<div className='relative overflow-visible'>
			{/* overlay */}
			<AnimatePresence>
				{(wantsMenu || dropdownOpen) && (
					<motion.div
						className='fixed inset-0 z-[40]'
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ type: 'tween', duration: 0.18, ease: EASE }}
						onMouseDown={closeMenuSmooth}
					/>
				)}
			</AnimatePresence>

			{/* ВЕРХНЯЯ ПЛАШКА */}
			<motion.div
				className={[
					'relative z-[60] h-[50px] flex justify-start items-center gap-[5px] bg-[#576BC7] px-[5px] overflow-hidden shadow-lg rounded-[10px]',
				].join(' ')}
				style={{ width }}
				animate={{ width }}
				transition={{ type: 'tween', duration: DUR, ease: EASE }}
				onAnimationComplete={() => {
					// ✅ список открываем только после того как ширина доехала
					if (wantsMenu) setDropdownOpen(true)
				}}
			>
				{/* куб — показываем только пока меню не открыто */}
				<AnimatePresence initial={false}>
					{!wantsMenu && (
						<motion.button
							key='cube'
							type='button'
							className='w-10 h-10 shrink-0 flex items-center justify-center hover:bg-[#6A7FD4] text-white rounded-[5px] transition-colors cursor-pointer'
							onClick={() => {
								setOpen(false)
								setDropdownOpen(false)
								setMenuOpen(true)
							}}
							initial={{ opacity: 0, scale: 0.96 }}
							animate={{ opacity: 1, scale: 1 }}
							exit={{ opacity: 0, scale: 0.96 }}
							transition={{ type: 'tween', duration: 0.18, ease: EASE }}
						>
							<Cube className='w-[15px] h-[15px]' />
						</motion.button>
					)}
				</AnimatePresence>

				<div className='h-10 flex items-center flex-1 min-w-0'>
					{/* ✅ важное: mode="wait" + одинаковые duration/ease → без рывков */}
					<AnimatePresence mode='wait' initial={false}>
						{wantsMenu ? (
							<motion.div
								key='menu-title'
								className='h-10 w-full min-w-0'
								initial={{ opacity: 0, x: -8 }}
								animate={{ opacity: 1, x: 0 }}
								exit={{ opacity: 0, x: -8 }}
								transition={{ type: 'tween', duration: 0.22, ease: EASE }}
							>
								<div className='h-10 w-full min-w-0 rounded-[5px] bg-white px-3 flex items-center gap-2'>
									<div className='w-[18px] h-[18px] grid place-items-center shrink-0'>
										<Cube />
									</div>

									<span className='text-[14px] font-medium text-[#343434] truncate'>
										Меню
									</span>
								</div>
							</motion.div>
						) : !open ? (
							<motion.button
								key='btn'
								type='button'
								className='w-10 h-10 shrink-0 flex items-center justify-center hover:bg-[#6A7FD4] rounded-[5px] transition-colors cursor-pointer'
								onClick={() => {
									setOpen(true)
									setMenuOpen(false)
									setDropdownOpen(false)
								}}
								initial={{ opacity: 0, scale: 0.98 }}
								animate={{ opacity: 1, scale: 1 }}
								exit={{ opacity: 0, scale: 0.98 }}
								transition={{ type: 'tween', duration: 0.18, ease: EASE }}
							>
								<Loopa className='w-[15px] h-[15px] text-white' />
							</motion.button>
						) : (
							<motion.div
								key='input'
								className='h-10 w-full min-w-0'
								initial={{ opacity: 0, x: -8 }}
								animate={{ opacity: 1, x: 0 }}
								exit={{ opacity: 0, x: -8 }}
								transition={{ type: 'tween', duration: 0.22, ease: EASE }}
							>
								<div className='relative h-10 w-full min-w-0'>
									<div className='absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none'>
										<Loopa className='w-[15px] h-[15px] text-[#BEC5E8]' />
									</div>

									<input
										id={INPUT_ID}
										placeholder='Введите запрос'
										className='h-10 w-full min-w-0 rounded-[5px] bg-white pl-10 pr-3 text-[16px] outline-none'
										value={query}
										onChange={e => setQuery(e.target.value)}
										onBlur={() => setOpen(false)}
										onKeyDown={e => {
											if (e.key === 'Escape') setOpen(false)
										}}
									/>
								</div>
							</motion.div>
						)}
					</AnimatePresence>
				</div>
			</motion.div>

			{/* ДРОПДАУН АБСОЛЮТНЫЙ */}
			<AnimatePresence
				initial={false}
				onExitComplete={() => {
					// когда список закрылся — только потом схлопываем верх
					if (menuOpen) setMenuOpen(false)
				}}
			>
				{dropdownOpen && (
					<motion.div
						key='dropdown'
						className='absolute left-0 top-[40px] z-[40] w-[150px] bg-[#576BC7] rounded-b-[10px] shadow-lg overflow-hidden'
						onMouseDown={e => e.stopPropagation()}
						// ✅ мягко: и height, и opacity, и y
						initial={{ height: 0, opacity: 0, y: -4 }}
						animate={{ height: DROPDOWN_H, opacity: 1, y: 0 }}
						exit={{ height: 0, opacity: 0, y: -4 }}
						transition={{ type: 'tween', duration: 0.28, ease: EASE }}
					>
						{/* контент внутри не влияет на анимацию высоты */}
						<div className='h-[542px]'>
							<MenuList open={true} embedded onClose={closeMenuSmooth} />
						</div>

						<motion.div
							className='absolute left-0 right-0 bottom-0 h-[10px] bg-[#576BC7] pointer-events-none'
							initial={false}
							animate={{ opacity: dropdownOpen ? 1 : 0 }}
							transition={{ type: 'tween', duration: 0.18, ease: 'linear' }}
						/>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	)
}

export default Menu
