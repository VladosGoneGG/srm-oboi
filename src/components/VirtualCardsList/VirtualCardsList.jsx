import { motion } from 'motion/react'
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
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
const FOOTER_OFFSET = 0 // ✅ ровно 20px над футером

export default function VirtualCardsList({ cards, onCardClick }) {
	const parentRef = useRef(null)

	const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
	const [footerGap, setFooterGap] = useState(2)

	// 🔁 если список поменялся (поиск / фильтр)
	useEffect(() => {
		setVisibleCount(PAGE_SIZE)
	}, [cards])

	// ✅ учитываем fixed footer + 20px
	useLayoutEffect(() => {
		const footer = document.querySelector('footer')
		if (!footer) return

		const update = () => {
			const h = footer.offsetHeight || 0
			setFooterGap(h + FOOTER_OFFSET)
		}

		update()

		const ro = new ResizeObserver(update)
		ro.observe(footer)

		window.addEventListener('resize', update)
		return () => {
			ro.disconnect()
			window.removeEventListener('resize', update)
		}
	}, [])

	const visibleCards = useMemo(
		() => cards.slice(0, Math.min(visibleCount, cards.length)),
		[cards, visibleCount],
	)

	// 🔽 подгружаем при прокрутке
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
			style={{ minHeight: 0 }}
		>
			<div className='flex flex-col pb-6'>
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

				{/* ✅ ровно футер + 20px */}
				<div style={{ height: footerGap }} />
			</div>
		</div>
	)
}
