const ClientInfoPay = () => {
	return (
		<div className='flex flex-col gap-1 font-family-noto'>
			{/* Оплата */}
			<div className='w-[105px] h-[40px] rounded-[5px] border-2 border-[#6F86FF]'>
				{/* Header */}
				<div className='h-[18px] rounded-b-[5px] bg-[#6F86FF] flex items-center justify-center'>
					<span className='text-[10px] font-bold text-white'>Оплата</span>
				</div>

				{/* Content */}
				<div className='flex h-[calc(100%-18px)] items-center justify-center gap-1'>
					<span className='text-[10px] font-semibold text-black'>
						105&nbsp;600
					</span>
					<span className='text-[#BFC7F4] text-[10px] font-semibold'>₽</span>
					<span className='text-[#6F86FF] text-[10px] font-semibold'>
						– 17.01
					</span>
				</div>
			</div>

			{/* Сеанс в ИС */}
			<div className='w-[105px] h-[40px] rounded-[5px] border-2 border-[#7A86C2]'>
				{/* Header */}
				<div className='h-[18px] rounded-b-[5px] bg-[#7A86C2] flex items-center justify-center'>
					<span className='text-[10px] font-bold text-white'>Сеанс в ИС</span>
				</div>

				{/* Content */}
				<div className='flex h-[calc(100%-18px)] items-center justify-center'>
					<span className='text-[10px] font-semibold text-black'>
						10.06.2025
					</span>
					<span className='mx-1 text-black text-[10px]'>в</span>
					<span className='text-[10px] font-semibold text-black'>17:53</span>
				</div>
			</div>
		</div>
	)
}

export default ClientInfoPay
