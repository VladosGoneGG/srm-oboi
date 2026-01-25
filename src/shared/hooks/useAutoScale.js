import { useEffect } from 'react'

export function useAutoScale(baseWidth = 1420) {
	useEffect(() => {
		const el = document.getElementById('app-scale')
		if (!el) return

		const applyScale = () => {
			const scale = window.innerWidth / baseWidth

			el.style.transform = `scale(${scale})`
			el.style.transformOrigin = 'top left'
			el.style.width = `${baseWidth}px`
			el.style.height = `${window.innerHeight / scale}px`
		}

		applyScale()
		window.addEventListener('resize', applyScale)

		return () => window.removeEventListener('resize', applyScale)
	}, [baseWidth])
}
