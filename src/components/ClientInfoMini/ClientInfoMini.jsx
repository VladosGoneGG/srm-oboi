import Colors from '../../assets/svg/colors.svg?react'

const ClientInfoMini = () => {
	return (
		<div className='w-full max-w-[350px] flex flex-row justify-start items-start gap-2.5'>
			<div>
				<Colors />
			</div>
			<div className='w-full flex flex-col'>
				<div className='flex flex-row justify-start items-center gap-2.5'>
					<p className='text-[16px] font-family-noto font-semibold truncate'>
						Дом обоев
					</p>
					<p className='text-[14px]'>Дизайнер</p>
				</div>

				<div className='flex flex-row justify-start items-center gap-2.5'>
					<p className='text-[10px]'>Кол-во адресов: 3</p>
					<p className='text-[12px]'>ООО Рога и Копыта</p>
				</div>

				<div className='flex flex-col'>
					<span
						className='
			relative
			inline-flex
			items-center
			gap-2
			text-[12px]
			text-[#BFC7F4]
			leading-none
			before:content-[""]
			before:block
			before:w-[64px]
			before:h-px
			before:bg-[#BFC7F4]
			after:content-[""]
			after:block
			after:w-[168px]
			after:h-px
			after:bg-[#BFC7F4]
		'
					>
						Менеджер
					</span>

					<p className=' text-[12px] text-black pl-2'>Грехов Сергей</p>
				</div>
			</div>
		</div>
	)
}

export default ClientInfoMini
