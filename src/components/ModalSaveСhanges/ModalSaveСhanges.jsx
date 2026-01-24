import SaveIcon from '../../assets/svg/save.svg?react'

const ModalSaveСhanges = () => {
	return (
		<div className='w-full h-[30px] pl-[2px] pr-[5px] flex flex-row justify-between items-center bg-[#EDF2F6]'>
			<button className='w-[184px] h-[26px] pl-2.5 text-[12px] flex flex-row items-center justify-start rounded-[2px] gap-2.5 text-white bg-[#576BC7] cursor-pointer hover:bg-[#7188F2] active:bg-[#EDF2F6] active:text-[#576BC7] transition-colors ease-in-out'>
				<SaveIcon />
				Сохранить изменения
			</button>
			<div className='flex flex-col items-end text-[9px]'>
				<p className='text-[#343434]'>
					<span className=' text-[#BEC5E8]'>Обновлено:</span>
					01.06.2025 - 17:35 - Грехов Сергей
				</p>
				<p className='text-[#343434]'>
					<span className=' text-[#BEC5E8]'>Создано:</span>01.06.2025 - 17:35 -
					Грехов Сергей
				</p>
			</div>
		</div>
	)
}

export default ModalSaveСhanges
