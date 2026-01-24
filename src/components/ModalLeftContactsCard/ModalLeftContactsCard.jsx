import EditIcon from '../../assets/svg/edit.svg?react'

const ModalLeftContactsCard = ({ item, onEdit }) => {
	return (
		<div className='w-full bg-[#FAFAFA] border border-[#EDF2F6] rounded-[2px] px-[20px] h-[80px] flex items-start justify-between'>
			<div className='flex flex-col gap-[2px]'>
				<p className='text-[12px] font-bold text-black'>{item.fio || '—'}</p>
				<p className='text-[8px] text-[#343434]'>{item.position || '—'}</p>
				<p className='text-[8px] text-[#343434]'>{item.phone || '—'}</p>
				<p className='text-[8px] text-[#343434]'>{item.email || '—'}</p>
			</div>

			<button
				type='button'
				className='shrink-0 cursor-pointer self-start mt-[2px]'
				onClick={e => {
					e.stopPropagation()
					onEdit?.(item.id)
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

export default ModalLeftContactsCard
