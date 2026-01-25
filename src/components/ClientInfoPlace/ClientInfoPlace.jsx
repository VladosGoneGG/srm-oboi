import HomeF from '../../assets/svg/homeflag.svg?react'
import HomeM from '../../assets/svg/map.svg?react'

const ClientInfoPlace = ({ card }) => {
	const address = card?.settings?.addresses?.[0]

	const city = address?.city || '—'
	const street = address?.street || ''
	const building = address?.building || ''

	const fullAddress =
		street || building
			? `${street}${street && building ? ', ' : ''}${building}`
			: '—'

	return (
		<div className='w-full max-w-[150px] flex flex-row justify-start items-start gap-2.5'>
			<div className='w-full flex flex-col gap-2 '>
				<div className='flex flex-col justify-start items-start gap-0.5 '>
					<p className='text-[12px] font-family-noto font-semibold'>{city}</p>

					{/* округ у тебя в API пока нет — оставляем пусто/заглушку */}
					<p className='text-[9px]'>{address?.comment || ''}</p>
				</div>

				<div className='flex flex-col justify-start items-start gap-0.5'>
					<div className='flex flex-row items-center gap-[3.5px] '>
						<HomeF />
						<p className='text-[10px]'>{building || '—'}</p>
					</div>

					<div className='flex flex-row items-center gap-[3.5px]'>
						<HomeM />
						<p className='text-[12px]'>{fullAddress}</p>
					</div>
				</div>
			</div>
		</div>
	)
}

export default ClientInfoPlace
