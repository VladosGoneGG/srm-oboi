import { useLayoutEffect } from 'react'

export function useAutoScale(baseZoom = 1.5) {
	useLayoutEffect(() => {
		const el = document.getElementById('app-scale')
		if (!el) return

		const ua = navigator.userAgent.toLowerCase()
		const isFirefox = ua.includes('firefox')

		el.style.transformOrigin = '0 0'

		const apply = () => {
			// ✅ фиксируем всегда одно значение
			const scale = Math.round(baseZoom * 1000) / 1000

			if (!isFirefox) {
				// Chrome/Edge/Safari — максимально похоже на браузерный zoom
				el.style.zoom = String(scale)
				el.style.transform = ''
				el.style.width = '100%'
				el.style.height = '100%'
			} else {
				// Firefox — zoom нет, делаем transform
				el.style.zoom = ''
				el.style.transform = `scale(${scale})`
				// чтобы контент не "обрезался" по ширине контейнера
				el.style.width = `${100 / scale}%`
				el.style.height = `${100 / scale}%`
			}
		}

		apply()
		requestAnimationFrame(apply)

		// можно оставить resize — чтобы Firefox корректно пересчитал размеры
		window.addEventListener('resize', apply)
		return () => window.removeEventListener('resize', apply)
	}, [baseZoom])
}
