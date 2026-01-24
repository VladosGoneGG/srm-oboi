import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import YesDoc from '../../assets/svg/yes.svg?react'

const HoverCheck = props => (
	<svg viewBox='0 0 24 24' fill='none' aria-hidden='true' {...props}>
		<path
			d='M6 12.5l3.2 3.2L18 6.9'
			stroke='currentColor'
			strokeWidth='2.4'
			strokeLinecap='round'
			strokeLinejoin='round'
		/>
	</svg>
)

const DocCheckbox = ({ checked, onToggle }) => {
	const [hovered, setHovered] = useState(false)

	const showCheckedIcon = checked && !hovered
	const showGrayCheck = hovered // и для checked, и для unchecked на hover

	return (
		<motion.button
			type='button'
			onClick={e => onToggle?.(e)}
			onMouseEnter={() => setHovered(true)}
			onMouseLeave={() => setHovered(false)}
			className={[
				'relative shrink-0',
				'w-[15px] h-[15px]',
				'rounded-[2px]',
				'cursor-pointer select-none',
				'focus:outline-none',
			].join(' ')}
			initial={false}
			animate={{
				backgroundColor: checked
					? 'rgba(0,0,0,0)'
					: hovered
						? '#FFFFFF'
						: '#EEF2F7',

				borderColor: checked
					? hovered
						? '#22B009'
						: 'rgba(0,0,0,0)'
					: hovered
						? '#AAB3E7'
						: 'rgba(0,0,0,0)',

				borderWidth: hovered ? 2 : 0,
				scale: hovered ? 1.03 : 1,
			}}
			transition={{ duration: 0.18, ease: 'easeInOut' }}
		>
			{/* hover-галочка (и когда выбрано, и когда нет) */}
			<motion.span
				className='absolute inset-0 flex items-center justify-center'
				initial={false}
				animate={{
					opacity: showGrayCheck ? 1 : 0,
					scale: showGrayCheck ? 1 : 0.98,
				}}
				transition={{ duration: 0.16, ease: 'easeInOut' }}
				style={{ pointerEvents: 'none', color: '#AAB3E7' }}
			>
				<HoverCheck className='w-[14px] h-[14px]' />
			</motion.span>

			{/* выбранный (зелёный) — только когда НЕ hover */}
			<AnimatePresence>
				{showCheckedIcon && (
					<motion.span
						className='absolute inset-0 flex items-center justify-center'
						initial={{ opacity: 0, scale: 0.95 }}
						animate={{ opacity: 1, scale: 1 }}
						exit={{ opacity: 0, scale: 0.97 }}
						transition={{ duration: 0.18, ease: 'easeInOut' }}
						style={{ pointerEvents: 'none' }}
					>
						<YesDoc className='w-full h-full' />
					</motion.span>
				)}
			</AnimatePresence>
		</motion.button>
	)
}

export default DocCheckbox
