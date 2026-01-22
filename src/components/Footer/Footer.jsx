import { Button } from '@heroui/react'
import Logo from '../../assets/svg/logo.svg?react'
import Pluse from '../../assets/svg/pluse.svg?react'

const Footer = () => {
	return (
		<footer className='flex justify-center items-center h-[50px] shadow-[0px_0px_10px_rgba(0,0,0,0.15)]'>
			<div className='w-full flex justify-between items-center'>
				<p className='pl-[50px]'>Доброе утро, Сергей!</p>
				<Logo />
				<Button
					className={
						'w-[130px] h-[30px] mr-2.5 bg-[#576BC7] text-[12px] font-bold rounded-[5px] cursor-pointer hover:scale-99 hover:bg-[#7188F2] active:opacity-50 gap-2.5'
					}
				>
					<Pluse className={'w-[12px] h-[12px]'} />
					Новый
				</Button>
			</div>
		</footer>
	)
}

export default Footer
