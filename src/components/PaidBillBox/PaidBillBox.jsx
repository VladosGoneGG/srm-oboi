const PaidBillBox = ({
	title = '',
	date = '',
	sum = '0 ₽',

	// 🔧 настройки
	widthClass = 'w-[75px]',
	heightClass = 'h-[45px]',
	headerHeightClass = 'h-[24px]',
	headerBgClass = 'bg-[#C9D1F2]',
	bodyBgClass = 'bg-[#EDF2F6]',
}) => {
	return (
		<div
			className={[
				widthClass,
				heightClass,
				'rounded-[5px] overflow-hidden',
			].join(' ')}
		>
			{/* верхняя плашка */}
			<div
				className={[
					headerHeightClass,
					headerBgClass,
					'flex items-center justify-center',
				].join(' ')}
			>
				<p className='text-[10px] font-bold text-[#000]'>{title}</p>
			</div>

			{/* нижняя строка */}
			<div
				className={[
					'flex items-center justify-center px-[5px] gap-[5px]',
					bodyBgClass,
					// высота = общая - шапка, но оставляем как раньше по умолчанию
				].join(' ')}
				style={{ height: 'calc(100% - 24px)' }}
			>
				<p className='text-[10px] text-[#343434]'>{date}</p>
				<p className='text-[10px] font-bold text-[#343434]'>{sum}</p>
			</div>
		</div>
	)
}

export default PaidBillBox
