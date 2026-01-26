import Colors from '../../assets/svg/colors.svg?react'

const ClientInfoMini = ({ card }) => {
	const nameClient = card?.nameClient || '—'
	const typeClient = card?.typeClient || '—'

	const addressesCount = card?.settings?.addresses?.length ?? 0
	const contragentName = card?.settings?.contragents?.[0]?.name || '—'

	// ✅ назначенный менеджер: берём из typeManager (то, что ты сохраняешь при выборе)
	// если вдруг в ответе придёт иначе — оставляем fallback'и
	const managerName =
		(card?.typeManager || '').trim() ||
		(card?.managerName || '').trim() ||
		(card?.meta?.typeManager || '').trim() ||
		(card?.createdManager || '').trim() ||
		'—'

	return (
		<div className='w-full max-w-[350px] flex flex-row justify-start items-start gap-2.5'>
			<div>
				<Colors />
			</div>

			<div className='w-full flex flex-col '>
				<div className='flex flex-row justify-start items-center gap-2.5'>
					<p className='text-[16px] max-w-[250px] font-family-noto font-semibold truncate'>
						{nameClient}
					</p>

					<p className='text-[14px] pb-[2px]'>{typeClient}</p>
				</div>

				<div className='flex flex-row justify-start items-center gap-2.5'>
					<p className='text-[10px]'>Кол-во адресов: {addressesCount}</p>

					<p className='text-[12px] truncate'>{contragentName}</p>
				</div>

				<div className='flex flex-col'>
					<span
						className='
              relative
              inline-flex
              items-center
              gap-2
              text-[12px]
              text-[#BFC7F4]
              leading-none
              before:content-[""]
              before:block
              before:w-[64px]
              before:h-px
              before:bg-[#BFC7F4]
              after:content-[""]
              after:block
              after:w-[168px]
              after:h-px
              after:bg-[#BFC7F4]
            '
					>
						Менеджер
					</span>

					<p className='text-[12px] text-black pl-2'>{managerName}</p>
				</div>
			</div>
		</div>
	)
}

export default ClientInfoMini
