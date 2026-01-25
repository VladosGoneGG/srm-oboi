import EditIcon from '../../assets/svg/edit.svg?react'
import IsIcon from '../../assets/svg/isrow.svg?react'
import MailIconC from '../../assets/svg/mailcont.svg?react'
import TelefIcon from '../../assets/svg/telefon.svg?react'

const ModalLeftContactsCard = ({ item, onEdit }) => {
	return (
		<div className='w-full bg-[#FAFAFA] border border-[#EDF2F6] rounded-[2px] px-[20px] py-2.5 h-[90px] flex items-start justify-between font-family-noto'>
			<div className='flex flex-col gap-[2px]'>
				<p className='text-[12px] flex gap-[5px] font-bold text-black'>
					{item.fio || '—'}
					<IsIcon />
				</p>
				<p className='text-[8px] text-[#343434]'>{item.position || '—'}</p>
				<p className='flex items-center gap-[5px] text-[12px] text-[#343434]'>
					<TelefIcon />
					{item.phone || '—'}
				</p>
				<p className='flex items-center gap-[5px]  text-[12px] text-[#343434]'>
					<MailIconC />
					{item.email || '—'}
				</p>
			</div>

			<button
				type='button'
				className='shrink-0 cursor-pointer self-start mr-[-10px] mt-[0px]'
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

export default ModalLeftContactsCard
