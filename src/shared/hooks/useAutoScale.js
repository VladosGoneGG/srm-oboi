import { useLayoutEffect } from 'react'

export function useAutoScale(baseWidth = 1420) {
	useLayoutEffect(() => {
		const el = document.getElementById('app-scale')
		if (!el) return

		el.style.transformOrigin = 'top left'

		const apply = () => {
			const w = window.innerWidth
			const h = window.innerHeight
			if (!w || !h) return

			let scale = w / baseWidth

			// чуть уменьшает "дрожь" и мыло на дробных значениях
			scale = Math.round(scale * 1000) / 1000

			el.style.transform = `scale(${scale})`
			el.style.width = `${baseWidth}px`

			// ✅ КРИТИЧНО: иначе низ будет "обрезан" и не докрутится
			el.style.height = `${h / scale}px`
		}

		apply()
		window.addEventListener('resize', apply)
		window.addEventListener('orientationchange', apply)
		return () => {
			window.removeEventListener('resize', apply)
			window.removeEventListener('orientationchange', apply)
		}
	}, [baseWidth])
}
