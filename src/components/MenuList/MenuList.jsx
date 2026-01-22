import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'

import AuditIco from '../../assets/svg/audit.svg?react'
import CalendarIco from '../../assets/svg/calendar.svg?react'
import ChartIco from '../../assets/svg/chart.svg?react'
import CrmIco from '../../assets/svg/crm.svg?react'
import ExitIco from '../../assets/svg/exit.svg?react'
import ImportIco from '../../assets/svg/import.svg?react'
import Inmedi from '../../assets/svg/in-med.svg?react'
import KanbanIco from '../../assets/svg/kanban.svg?react'
import MailIco from '../../assets/svg/mail.svg?react'
import ServiceIco from '../../assets/svg/service.svg?react'
import SettingsIco from '../../assets/svg/settings.svg?react'
import UserIco from '../../assets/svg/user.svg?react'

const caretVariants = {
	closed: { rotate: 0 },
	open: { rotate: 180 },
}

const submenuVariants = {
	closed: { height: 0, opacity: 0 },
	open: { height: 'auto', opacity: 1 },
}

const MenuList = ({ open, onClose, embedded = false }) => {
	const [expanded, setExpanded] = useState({ crm: false, service: false })

	const items = useMemo(
		() => [
			{ id: 'clients', label: 'Клиенты', icon: UserIco, href: '#' },
			{
				id: 'crm',
				label: 'CRM',
				icon: CrmIco,
				children: [
					{ id: 'daily', label: 'Ежедневник', icon: CalendarIco, href: '#' },
					{ id: 'kanban', label: 'Канбан', icon: KanbanIco, href: '#' },
				],
			},
			{ id: 'analytics', label: 'Аналитика', icon: ChartIco, href: '#' },
			{
				id: 'service',
				label: 'Сервис',
				icon: ServiceIco,
				children: [
					{ id: 'mail', label: 'Рассылки', icon: MailIco, href: '#' },
					{ id: 'settings', label: 'Настройки', icon: SettingsIco, href: '#' },
					{ id: 'import', label: 'Импорт', icon: ImportIco, href: '#' },
					{ id: 'audit', label: 'Аудит', icon: AuditIco, href: '#' },
				],
			},
		],
		[],
	)

	const toggleGroup = id => setExpanded(prev => ({ ...prev, [id]: !prev[id] }))

	// embedded: компонент уже "внутри" выпадашки, поэтому просто рендерим контент
	if (embedded) {
		return (
			<div className='w-full h-full flex flex-col'>
				<div className='mt-4 flex-1 overflow-y-auto overflow-x-hidden'>
					{items.map(item => {
						const Icon = item.icon
						const isGroup = !!(item.children && item.children.length)
						const isOpen = !!expanded[item.id]
						const caretColor =
							isGroup && isOpen ? 'text-[#576BC7]' : 'text-white/90'

						return (
							<div key={item.id} className='relative'>
								{/* белая подложка на всю ширину строки/подсписка */}
								<motion.div
									className='absolute left-0 right-0 top-0 bottom-0 bg-white z-0'
									animate={{ opacity: isGroup && isOpen ? 1 : 0 }}
									transition={{ type: 'tween', duration: 0.08, ease: 'linear' }}
									style={{ pointerEvents: 'none' }}
								/>

								<div className='relative z-10'>
									<button
										type='button'
										className={[
											'w-full h-[36px] flex items-center gap-2 px-3 cursor-pointer justify-between transition-colors',
											isGroup && isOpen
												? 'text-[#576BC7]'
												: 'text-white hover:bg-[#6A7FD4]',
										].join(' ')}
										onClick={() => {
											if (isGroup) toggleGroup(item.id)
											else onClose()
										}}
									>
										<span className='flex items-center gap-2 min-w-0'>
											{Icon ? (
												<Icon
													className={[
														'w-[16px] h-[16px] shrink-0',
														isGroup && isOpen ? 'text-[#576BC7]' : 'text-white',
													].join(' ')}
												/>
											) : null}
											<span className='text-[13px] truncate'>{item.label}</span>
										</span>

										{isGroup ? (
											<motion.span
												className={['shrink-0', caretColor].join(' ')}
												variants={caretVariants}
												animate={isOpen ? 'open' : 'closed'}
												transition={{
													type: 'tween',
													duration: 0.18,
													ease: 'easeInOut',
												}}
											>
												<Inmedi className='w-[14px] h-[14px]' />
											</motion.span>
										) : null}
									</button>

									<AnimatePresence initial={false}>
										{isGroup && isOpen && (
											<motion.div
												className='relative'
												initial='closed'
												animate='open'
												exit='closed'
												variants={submenuVariants}
												transition={{
													type: 'tween',
													duration: 0.2,
													ease: 'easeInOut',
												}}
											>
												<div className='relative overflow-hidden'>
													<div className='p-1 flex flex-col gap-1'>
														{item.children.map(ch => {
															const ChIcon = ch.icon
															return (
																<button
																	key={ch.id}
																	type='button'
																	className={[
																		'w-full h-[40px] flex items-center gap-2 rounded-[5px] px-3 cursor-pointer',
																		'bg-[#6A7FD4] hover:bg-[#5F72CF] transition-colors',
																		'text-white',
																	].join(' ')}
																	onClick={onClose}
																>
																	{ChIcon ? (
																		<ChIcon className='w-[16px] h-[16px] shrink-0' />
																	) : null}
																	<span className='text-[13px] truncate'>
																		{ch.label}
																	</span>
																</button>
															)
														})}
													</div>
												</div>
											</motion.div>
										)}
									</AnimatePresence>
								</div>
							</div>
						)
					})}
				</div>

				<div className='pt-2 shrink-0 flex justify-center'>
					<button
						type='button'
						className='w-[140px] h-[30px] flex items-center justify-center gap-2 px-3 mb-3 rounded-[5px] cursor-pointer text-white hover:bg-[#E7464F] active:bg-[#E7464F]/50 transition-colors'
						onClick={onClose}
					>
						<ExitIco className='w-[14px] h-[14px]' />
						<span className='text-[13px]'>Выход</span>
					</button>
				</div>
			</div>
		)
	}

	// если вдруг где-то используешь старый режим — оставь как хочешь,
	// но тебе сейчас нужен embedded, поэтому сюда можно вообще не заходить.
	return open ? null : null
}

export default MenuList
