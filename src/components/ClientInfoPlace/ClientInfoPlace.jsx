import HomeF from '../../assets/svg/homeflag.svg?react'
import HomeM from '../../assets/svg/map.svg?react'

const ClientInfoPlace = () => {
	return (
		<div className='w-full max-w-[150px] flex flex-row justify-start items-start gap-2.5'>
			<div className='w-full flex flex-col gap-2 '>
				<div className='flex flex-col justify-start items-start gap-0.5 '>
					<p className='text-[12px] font-family-noto font-semibold'>
						Нижний Новгород
					</p>
					<p className='text-[9px]'>Центральный округ</p>
				</div>

				<div className='flex flex-col justify-start items-start gap-0.5'>
					<div className='flex flex-row items-center gap-[3.5px] '>
						<HomeF />
						<p className='text-[10px] '>Седьмое небо</p>
					</div>
					<div className='flex flex-row items-center gap-[3.5px]'>
						<HomeM />
						<p className='text-[12px]'>ул. Бетанкура, 1</p>
					</div>
				</div>
			</div>
		</div>
	)
}

export default ClientInfoPlace
