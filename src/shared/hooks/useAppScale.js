import { useEffect } from 'react'

export function useAppScale(scale = 1.2) {
	useEffect(() => {
		const frame = document.getElementById('app-frame')
		const el = document.getElementById('app-scale')
		if (!frame || !el) return

		const apply = () => {
			// фиксируем scale
			el.style.transformOrigin = 'top left'
			el.style.transform = `scale(${scale})`

			// компенсация, чтобы layout не "улетал"
			el.style.width = `${100 / scale}%`
			el.style.height = `${100 / scale}%`

			// рамка всегда во весь viewport
			frame.style.position = 'relative'
			frame.style.width = '100vw'
			frame.style.height = '100vh'
			frame.style.overflow = 'hidden'
			frame.style.margin = '0'
			frame.style.display = 'block'
		}

		apply()

		// на resize/ориентации — повторяем
		const onResize = () => apply()
		window.addEventListener('resize', onResize)

		// ✅ блокируем "случайный" zoom через Ctrl + колесо
		const onWheel = e => {
			if (e.ctrlKey) e.preventDefault()
		}

		// ✅ блокируем Ctrl/⌘ + +/-/0 (насколько позволяет браузер)
		const onKeyDown = e => {
			const isMac = navigator.platform.toLowerCase().includes('mac')
			const mod = isMac ? e.metaKey : e.ctrlKey
			if (!mod) return

			const k = e.key
			if (k === '+' || k === '=' || k === '-' || k === '_' || k === '0') {
				e.preventDefault()
			}
		}

		// wheel должен быть non-passive, иначе preventDefault не сработает
		window.addEventListener('wheel', onWheel, { passive: false })
		window.addEventListener('keydown', onKeyDown)

		return () => {
			window.removeEventListener('resize', onResize)
			window.removeEventListener('wheel', onWheel)
			window.removeEventListener('keydown', onKeyDown)
		}
	}, [scale])
}
