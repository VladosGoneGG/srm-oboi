import { useLayoutEffect } from 'react'

export function useAutoScale(baseWidth = 1350, baseZoom = 1.5) {
	useLayoutEffect(() => {
		const el = document.getElementById('app-scale')
		if (!el) return

		const ua = navigator.userAgent.toLowerCase()
		const isFirefox = ua.includes('firefox')

		// Firefox-ветка: обязательно origin
		el.style.transformOrigin = '0 0'

		const apply = () => {
			const w = window.innerWidth
			if (!w) return

			// ✅ Хотим "как 150%" по умолчанию
			// Но если экран узкий — уменьшаем, чтобы влезало
			let scale = (w / baseWidth) * baseZoom

			// ✅ не увеличиваем больше baseZoom (150%)
			if (scale > baseZoom) scale = baseZoom

			// ✅ округление уменьшает "дрожание"
			scale = Math.round(scale * 1000) / 1000

			if (!isFirefox) {
				// ✅ Chrome/Edge/Safari: zoom = максимально похоже на browser zoom
				el.style.zoom = String(scale)
				el.style.transform = ''
				el.style.width = '100%'
			} else {
				// 🦊 Firefox: transform fallback (без inner)
				el.style.zoom = ''
				el.style.transform = `scale(${scale})`
				el.style.width = `${100 / scale}%`
			}
		}

		// ✅ двойной прогон — иногда после first paint размеры другие
		apply()
		requestAnimationFrame(apply)

		window.addEventListener('resize', apply)
		return () => window.removeEventListener('resize', apply)
	}, [baseWidth, baseZoom])
}
