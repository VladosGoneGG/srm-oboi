import { motion } from 'motion/react'
import RefreshSvg from '../../assets/svg/refresh.svg?react'

const spin = {
	animate: {
		rotate: 360,
		transition: { repeat: Infinity, duration: 0.9, ease: 'linear' },
	},
}

const Refresh = ({ loading = false, onRefresh }) => {
	return (
		<button
			type='button'
			onClick={() => onRefresh?.()}
			disabled={loading}
			className='
				w-[95px] h-[40px]
				flex items-center justify-center gap-[6px]
				rounded-[6px]
				bg-[#576BC7]
				text-white text-[10px] font-bold
				cursor-pointer
				transition-all duration-150 ease-in-out
				hover:bg-[#6A7FD4]
				hover:scale-[1.06]
				active:scale-[0.98]
				min-w-0 px-0
				disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100
			'
		>
			{loading ? (
				<motion.span
					className='grid place-items-center w-[12px] h-[12px]'
					variants={spin}
					animate='animate'
				>
					<RefreshSvg className='text-white w-[12px] h-[12px]' />
				</motion.span>
			) : (
				<span className='grid place-items-center w-[12px] h-[12px]'>
					<RefreshSvg className='text-white w-[14px] h-[14px]' />
				</span>
			)}
		</button>
	)
}

export default Refresh
