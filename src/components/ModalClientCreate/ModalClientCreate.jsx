import { AnimatePresence, motion } from 'motion/react'
import { useEffect } from 'react'
import ModalCenter from '../ModalCenter/ModalCenter'
import ModalHead from '../ModalHead/ModalHead'
import ModalLeft from '../ModalLeft/ModalLeft'
import ModalRight from '../ModalRight/ModalRight'

const FOOTER_HEIGHT = 50
const GAP = 10

const ModalClientCreate = ({ open, onClose }) => {
	// Esc
	useEffect(() => {
		if (!open) return
		const onKeyDown = e => e.key === 'Escape' && onClose()
		window.addEventListener('keydown', onKeyDown)
		return () => window.removeEventListener('keydown', onKeyDown)
	}, [open, onClose])

	// scroll lock
	useEffect(() => {
		if (!open) return
		const prev = document.body.style.overflow
		document.body.style.overflow = 'hidden'
		return () => (document.body.style.overflow = prev)
	}, [open])

	return (
		<AnimatePresence>
			{open && (
				<>
					{/* Оверлей ТОЛЬКО над футером */}
					<motion.div
						className='fixed inset-x-0 top-0 z-50 bg-black/15'
						style={{ bottom: FOOTER_HEIGHT }}
						onClick={onClose} // ✅ вместо onMouseDown
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
					/>

					{/* Модалка */}
					<motion.div
						className='fixed z-50 right-[10px] pointer-events-auto'
						style={{ bottom: FOOTER_HEIGHT + GAP }}
						initial={{ opacity: 0, y: 0, scale: 0.98 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: 0, scale: 0.98 }}
						transition={{ duration: 0.2, ease: 'easeOut' }}
						onClick={e => e.stopPropagation()} // ✅ чтобы клик внутри не закрывал
						onMouseDown={e => e.stopPropagation()} // можно оставить
					>
						<div className='flex flex-col gap-[5px] w-[1100px] h-[550px] p-[5px] bg-[linear-gradient(180deg,#576BC7_0%,#EDF2F6_100%)] rounded-[10px] shadow-xl min-h-0'>
							<ModalHead />
							<div className='w-full flex flex-row gap-[5px] flex-1 min-h-0 items-stretch'>
								<ModalLeft />
								<ModalCenter />
								<ModalRight />
							</div>
						</div>
					</motion.div>
				</>
			)}
		</AnimatePresence>
	)
}

export default ModalClientCreate
