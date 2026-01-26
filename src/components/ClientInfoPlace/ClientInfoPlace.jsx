import { useMemo } from 'react'
import { useSelector } from 'react-redux'

import HomeF from '../../assets/svg/homeflag.svg?react'
import HomeM from '../../assets/svg/map.svg?react'

const ClientInfoPlace = ({ card }) => {
	// ✅ актуальные адреса из draft-store (если есть)
	const draftItems = useSelector(s => s.cardDraftAddresses?.items || [])

	const address = useMemo(() => {
		// 1) сначала draft (самое актуальное)
		const d = draftItems?.[0]
		if (d) {
			// draft: { city, district, location, address, ... }
			return {
				city: d.city ?? '',
				district: d.district ?? '',
				location: d.location ?? '',
				// address может быть строкой "street, building"
				address: d.address ?? '',
			}
		}

		// 2) иначе сервер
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
			// если бэк начнет отдавать district/location — подхватим
			district: a?.district ?? '',
			location: a?.location ?? '',
			address: fullAddress,
		}
	}, [draftItems, card])

	const city = address?.city || '—'
	const district = address?.district || '—'
	const location = address?.location || '—'
	const fullAddress = (address?.address || '').trim() || '—'

	return (
		<div className='w-full max-w-[150px] flex flex-row justify-start items-start gap-2.5'>
			<div className='w-full flex flex-col gap-2 '>
				<div className='flex flex-col justify-start items-start gap-0.5 '>
					{/* ✅ Город */}
					<p className='text-[12px] font-family-noto font-semibold'>{city}</p>

					{/* ✅ Округ */}
					<p className='text-[9px]'>{district}</p>
				</div>

				<div className='flex flex-col justify-start items-start gap-0.5'>
					{/* ✅ Расположение */}
					<div className='flex flex-row items-center gap-[3.5px] '>
						<HomeF />
						<p className='text-[10px]'>{location}</p>
					</div>

					{/* ✅ Адрес */}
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
