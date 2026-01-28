import EditIcon from '../../assets/svg/edit.svg?react'
import FlagCardIco from '../../assets/svg/homeflag.svg?react'
import MapCardIco from '../../assets/svg/map.svg?react'
import SkladCardIco from '../../assets/svg/sklad.svg?react'
import WhereCardIco from '../../assets/svg/where.svg?react'

const ModalLeftAdresCard = ({ item, onEdit }) => {
	// ✅ label возле SVG склада: берём building, если пусто — fallback по placeType
	const placeLabel =
		(item?.building ?? '').trim() ||
		(item?.placeType === 'warehouse' ? 'Склад' : 'Салон')

	return (
		<div className='w-full h-[130px] flex flex-row justify-between items-start bg-[#FAFAFA] border border-[#EDF2F6] rounded-[2px] pl-[20px] pr-[10px] py-[10px] font-family-noto'>
			<div className='flex flex-col justify-start items-start gap-[5px]'>
				<div className='w-full flex items-start justify-between'>
					<div className='flex flex-col'>
						<p className='text-[12px] font-bold leading-[1.1] text-black'>
							{item?.city || '—'}
						</p>
						<p className='text-[8px] text-black/70'>{item?.district || '—'}</p>
					</div>
				</div>

				<p className='flex items-center gap-[8px] text-[10px] font-bold text-black'>
					<SkladCardIco className='text-[#AAB3E7]' />
					{placeLabel || '—'}
				</p>

				<p className='flex items-center gap-[8px] text-[12px] text-black'>
					<MapCardIco className='text-[#AAB3E7]' />
					{item?.address || '—'}
				</p>

				<p className='flex items-center gap-[8px] text-[12px] text-black'>
					<FlagCardIco className='text-[#AAB3E7]' />
					{item?.location || '—'}
				</p>

				<p className='flex items-center gap-[8px] text-[12px] text-black'>
					<WhereCardIco className='text-[#AAB3E7]' />
					{item?.driveInfo || '—'}
				</p>
			</div>

			<button
				type='button'
				title='Редактировать'
				onClick={e => {
					e.stopPropagation()
					onEdit?.(item)
				}}
				className='shrink-0 cursor-pointer group'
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

export default ModalLeftAdresCard
