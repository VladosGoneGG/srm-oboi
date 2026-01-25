import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import ModalCenter from '../ModalCenter/ModalCenter'
import ModalHead from '../ModalHead/ModalHead'
import ModalLeft from '../ModalLeft/ModalLeft'
import ModalRight from '../ModalRight/ModalRight'

import { closeModal } from '../../features/cardModal/cardModalSlice'
import { makeSelectCardById } from '../../features/cards/cardSelectors'

const FOOTER_HEIGHT = 50
const GAP = 10

const ModalClientCreate = () => {
	const dispatch = useDispatch()

	const open = useSelector(s => s.cardModal.open)
	const cardId = useSelector(s => s.cardModal.cardId)
	const mode = useSelector(s => s.cardModal.mode)

	const onClose = () => dispatch(closeModal())

	// card из RTK Query
	const selectCard = useMemo(
		() => (cardId != null ? makeSelectCardById(cardId) : null),
		[cardId],
	)
	const card = useSelector(state => (selectCard ? selectCard(state) : null))

	// Esc
	useEffect(() => {
		if (!open) return
		const onKeyDown = e => e.key === 'Escape' && onClose()
		window.addEventListener('keydown', onKeyDown)
		return () => window.removeEventListener('keydown', onKeyDown)
	}, [open]) // eslint-disable-line react-hooks/exhaustive-deps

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
					<motion.div
						className='fixed inset-x-0 top-0 z-50 bg-black/15'
						style={{ bottom: FOOTER_HEIGHT }}
						onClick={onClose}
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
					/>

					<motion.div
						className='fixed z-50 right-[10px] pointer-events-auto'
						style={{ bottom: FOOTER_HEIGHT + GAP }}
						initial={{ opacity: 0, scale: 0.98 }}
						animate={{ opacity: 1, scale: 1 }}
						exit={{ opacity: 0, scale: 0.98 }}
						transition={{ duration: 0.2, ease: 'easeOut' }}
						onClick={e => e.stopPropagation()}
						onMouseDown={e => e.stopPropagation()}
					>
						<div className='flex flex-col gap-[5px] w-[1100px] h-[550px] p-[5px] bg-[linear-gradient(180deg,#576BC7_0%,#EDF2F6_100%)] rounded-[10px] shadow-xl min-h-0'>
							<ModalHead mode={mode} card={card} />

							<div className='w-full flex flex-row gap-[5px] flex-1 min-h-0 items-stretch'>
								<ModalLeft mode={mode} card={card} />
								<ModalCenter mode={mode} card={card} />
								<ModalRight mode={mode} card={card} />
							</div>
						</div>
					</motion.div>
				</>
			)}
		</AnimatePresence>
	)
}

export default ModalClientCreate
