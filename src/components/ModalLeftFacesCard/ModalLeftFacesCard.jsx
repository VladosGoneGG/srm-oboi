import EditIcon from '../../assets/svg/edit.svg?react'

const ModalLeftFacesCard = ({ item, onEdit }) => {
	return (
		<div className='w-full bg-[#FAFAFA] border border-[#EDF2F6] rounded-[2px] pl-[20px] h-[55px] flex items-center justify-between font-family-noto'>
			<div className='flex flex-col gap-[1px]'>
				<p className='text-[12px] font-bold text-black '>{item.name || '—'}</p>
				<p className='text-[8px] text-[#343434]'>ИНН: {item.inn || '—'}</p>
			</div>

			<button
				type='button'
				className='shrink-0 cursor-pointer self-start mr-[6px] mt-[6px]'
				onClick={e => {
					e.stopPropagation()
					onEdit?.(item)
				}}
				title='Редактировать'
			>
				<EditIcon
					className='
      w-5 h-5 
      text-[#343434]
      rounded-[2px]
      hover:bg-[#EDF2F6]
      active:bg-[#7188F2]
      active:text-white
      [&_.stroke]:stroke-current
      transition-colors ease-in-out
    '
				/>
			</button>
		</div>
	)
}

export default ModalLeftFacesCard
