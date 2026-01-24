import YesD from '../../assets/svg/yes.svg?react'

const ModalCenterDescr = () => {
	return (
		<div className='w-full  flex flex-col gap-2.5 justify-start items-center'>
			<div className='w-full h-[40px] rounded-[2px] flex flex-row justify-between items-center bg-[#EDF2F6] pl-[15px] pr-[6px]'>
				<p className='text-[16px] font-bold'>Описание</p>
				<div className='flex flex-col gap-[5xpx]'>
					<div className='flex justify-end items-center gap-2.5'>
						<p className='text-[10px]'>
							Полноценный доступ в <span className='tracking-widest'>ОЭ</span>
						</p>
						<YesD />
					</div>
					<p className='text-[10px]'>
						<span className='text-[#BEC5E8]'>Последний сеанс:</span> 17.05.2025
						в 17.51
					</p>
				</div>
			</div>
		</div>
	)
}

export default ModalCenterDescr
