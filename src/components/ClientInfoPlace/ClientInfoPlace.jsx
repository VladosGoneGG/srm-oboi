import { useMemo } from 'react'

import HomeF from '../../assets/svg/homeflag.svg?react'
import HomeM from '../../assets/svg/map.svg?react'

const ClientInfoPlace = ({ card }) => {
	// ✅ ТОЛЬКО серверные данные (чтобы не “прыгало” при редактировании)
	const address = useMemo(() => {
		const a = card?.settings?.addresses?.[0]
		if (!a) return null

		const street = a?.street ?? ''
		const building = a?.building ?? ''
		const fullAddress =
			street || building
				? `${street}${street && building ? ', ' : ''}${building}`
				: ''

		return {
			city: a?.city ?? '',
			district: a?.district ?? '',
			location: a?.location ?? '',
			address: fullAddress,
		}
	}, [card])

	const city = address?.city || '—'
	const district = address?.district || '—'
	const location = address?.location || '—'
	const fullAddress = (address?.address || '').trim() || '—'

	return (
		<div className='w-full max-w-[450px] flex flex-row justify-start items-start gap-2.5'>
			<div className='w-full flex flex-col gap-2 '>
				<div className='flex flex-col justify-start items-start gap-0.5 '>
					<p className='text-[12px] font-family-noto font-semibold'>{city}</p>
					<p className='text-[9px]'>{district}</p>
				</div>

				<div className='flex flex-col justify-start items-start gap-0.5'>
					<div className='flex flex-row items-center gap-[3.5px] '>
						<HomeF />
						<p className='text-[10px]'>{location}</p>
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
