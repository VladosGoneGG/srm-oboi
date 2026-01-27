import { useLayoutEffect } from 'react'

export function useAutoScale(baseWidth = 1420) {
	useLayoutEffect(() => {
		const el = document.getElementById('app-scale')
		if (!el) return

		el.style.transformOrigin = 'top left'

		const apply = () => {
			const scale = window.innerWidth / baseWidth

			el.style.transform = `scale(${scale})`
			el.style.width = `${baseWidth}px`
			el.style.height = `${window.innerHeight / scale}px`
		}

		apply()
		window.addEventListener('resize', apply)
		return () => window.removeEventListener('resize', apply)
	}, [baseWidth])
}
