import { motion } from 'motion/react'
import { useEffect, useMemo, useRef, useState } from 'react'
import ClientMiniCard from '../ClientMiniCard/ClientMiniCard'

const CARD_MOTION = {
	initial: { opacity: 0, y: 8, scale: 0.995 },
	animate: {
		opacity: 1,
		y: 0,
		scale: 1,
		transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] },
	},
}

const PAGE_SIZE = 10
const LOAD_AHEAD_PX = 100

// ✅ footer h=50px + gap 20px
const LIST_BOTTOM_PAD = 255

export default function VirtualCardsList({ cards, onCardClick }) {
	const parentRef = useRef(null)
	const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

	useEffect(() => {
		setVisibleCount(PAGE_SIZE)
	}, [cards])

	const visibleCards = useMemo(
		() => cards.slice(0, Math.min(visibleCount, cards.length)),
		[cards, visibleCount],
	)

	useEffect(() => {
		const el = parentRef.current
		if (!el) return

		let ticking = false

		const check = () => {
			if (visibleCount >= cards.length) return
			const distance = el.scrollHeight - el.scrollTop - el.clientHeight
			if (distance < LOAD_AHEAD_PX) {
				setVisibleCount(v => Math.min(v + PAGE_SIZE, cards.length))
			}
		}

		const onScroll = () => {
			if (ticking) return
			ticking = true
			requestAnimationFrame(() => {
				ticking = false
				check()
			})
		}

		el.addEventListener('scroll', onScroll, { passive: true })
		check()

		return () => el.removeEventListener('scroll', onScroll)
	}, [visibleCount, cards.length])

	return (
		<div
			ref={parentRef}
			className='h-full overflow-y-auto pt-2.5 px-2.5'
			style={{ minHeight: 0, paddingBottom: LIST_BOTTOM_PAD }}
		>
			<div className='flex flex-col'>
				{visibleCards.map(card => (
					<motion.div
						key={card.id}
						{...CARD_MOTION}
						onClick={() => onCardClick(card.id)}
						style={{ willChange: 'transform, opacity' }}
					>
						<ClientMiniCard cardId={card.id} />
					</motion.div>
				))}
			</div>
		</div>
	)
}
