import { useState } from 'react'

const ModalCenterCharacteristics = () => {
	const [value, setValue] = useState('')

	return (
		<div className='relative w-full min-h-[120px] mt-[5px] border border-[#E6EAF2] rounded-[2px]'>
			{/* Заголовок */}
			<span className='absolute -top-[5px] left-[11px] bg-white px-[4px] text-[8px] text-[#7188F2] leading-none'>
				Характеристика
			</span>

			{/* Контент */}
			<div className='w-full h-full px-[15px] pt-[14px] pb-[10px]'>
				<textarea
					value={value}
					onChange={e => setValue(e.target.value)}
					placeholder='Подробное описание клиента'
					className={[
						'w-full h-full resize-none',
						'text-[12px] text-black',
						'placeholder:text-black placeholder:text-[12px] placeholder:font-semibold',
						'outline-none bg-transparent',
						'leading-[1.4]',
					].join(' ')}
				/>
			</div>
		</div>
	)
}

export default ModalCenterCharacteristics
