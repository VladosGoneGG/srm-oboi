const ClientInfoNds = () => {
	return (
		<div className='flex flex-row items-center gap-2.5 font-family-noto'>
			{/* Без НДС */}
			<div className='w-[80px] h-[80px] rounded-[5px] border-2 border-[#D6E64A]'>
				<div className='h-[23px] rounded-b-[5px] bg-[#D6E64A] flex items-center justify-center'>
					<span className='text-[10px] font-bold text-black'>без НДС</span>
				</div>

				<div className='flex h-[calc(100%-28px)] items-center justify-center'>
					<span className='text-[10px] font-semibold text-black'>
						105&nbsp;600 <span className='text-[#BFC7F4]'>₽</span>
					</span>
				</div>
			</div>

			{/* С НДС */}
			<div className='w-[80px] h-[80px] rounded-[5px] border-2 border-[#7ED957]'>
				<div className='h-[23px]  rounded-b-[5px] bg-[#7ED957] flex items-center justify-center'>
					<span className='text-[10px] font-bold text-black'>с НДС 20%</span>
				</div>

				<div className='flex h-[calc(100%-28px)] items-center justify-center'>
					<span className='text-[10px] font-semibold text-black'>
						105&nbsp;600 <span className='text-[#BFC7F4]'>₽</span>
					</span>
				</div>
			</div>

			{/* Общая */}
			<div className='w-[80px] h-[80px] rounded-[5px] border-2 border-[#BFC7F4]'>
				<div className='h-[23px]  rounded-b-[5px] bg-[#BFC7F4] flex items-center justify-center'>
					<span className='text-[10px] font-bold text-black'>Общая</span>
				</div>

				<div className='flex h-[calc(100%-28px)] items-center justify-center'>
					<span className='text-[10px] font-semibold text-black'>
						211&nbsp;200 <span className='text-[#BFC7F4]'>₽</span>
					</span>
				</div>
			</div>
		</div>
	)
}

export default ClientInfoNds
