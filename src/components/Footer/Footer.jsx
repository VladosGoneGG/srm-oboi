import { Button } from '@heroui/react'
import { useDispatch, useSelector } from 'react-redux'

import Logo from '../../assets/svg/logo.svg?react'
import Pluse from '../../assets/svg/pluse.svg?react'
import { openCreate } from '../../features/cardModal/cardModalSlice'
import { getGreetingByTime } from '../../shared/utils/getGreeting'

const Footer = () => {
	const dispatch = useDispatch()
	const user = useSelector(state => state.auth.user)

	const greeting = getGreetingByTime()
	const name = user?.first_name || user?.login || ''

	return (
		<footer className='absolute left-0 right-0 bottom-0 z-50 flex justify-center items-center h-[50px] bg-white shadow-[0px_0px_10px_rgba(0,0,0,0.15)]'>
			<div className='w-full flex justify-between items-center'>
				<p className='pl-[50px]'>
					{greeting}
					{name ? `, ${name}!` : '!'}
				</p>

				<Logo />

				<Button
					onClick={() => dispatch(openCreate())}
					className='w-[130px] h-[30px] mr-2.5 bg-[#576BC7] text-[12px] font-bold rounded-[5px] cursor-pointer hover:bg-[#7188F2] active:opacity-50 gap-2.5'
				>
					<Pluse className='w-[12px] h-[12px]' />
					Новый
				</Button>
			</div>
		</footer>
	)
}

export default Footer
