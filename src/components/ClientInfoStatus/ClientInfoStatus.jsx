import NoS from '../../assets/svg/no.svg?react'
import YesS from '../../assets/svg/yes.svg?react'

const ClientInfoStatus = () => {
	return (
		<div className='w-full max-w-[120px] h-[80px] flex flex-col font-family-noto gap-[6px]'>
			<div className='flex justify-center items-center border-[2px] h-[20px] border-[#22B009] rounded-[5px]'>
				<p className='text-[10px] font-semibold'>Тестирует ИС</p>
			</div>
			<div className=' flex flex-col items-start justify-between px-[5px] gap-[6px]'>
				<div className='w-full flex flex-row justify-between items-center'>
					<p className='text-[10px]'>Договор</p>
					<YesS />
				</div>
				<div className='w-full flex flex-row justify-between items-center'>
					<p className='text-[10px]'>Эдо</p>
					<YesS />
				</div>
				<div className='w-full flex flex-row justify-between items-center'>
					<p className='text-[10px]'>Подключен к ИС</p>
					<NoS />
				</div>
			</div>
		</div>
	)
}

export default ClientInfoStatus
