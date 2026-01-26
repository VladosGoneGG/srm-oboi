import { useLayoutEffect } from 'react'

export function useAutoScale(baseWidth = 1350) {
	useLayoutEffect(() => {
		const outer = document.getElementById('app-scale')
		const inner = document.getElementById('app-scale-inner')
		if (!outer || !inner) return

		const apply = () => {
			const w = outer.clientWidth
			const scale = w / baseWidth

			inner.style.transform = `scale(${scale})`
			inner.style.width = `${100 / scale}%`
			inner.style.height = `${100 / scale}%`
		}

		apply()
		window.addEventListener('resize', apply)
		return () => window.removeEventListener('resize', apply)
	}, [baseWidth])
}
