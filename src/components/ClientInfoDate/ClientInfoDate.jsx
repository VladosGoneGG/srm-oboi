const ClientInfoDate = () => {
	return (
		<div className='flex flex-row items-center gap-2.5 font-family-noto'>
			{/* Выполнено */}
			<div className='w-[150px] h-[80px] rounded-[5px] border-2 border-[#7A86C2]'>
				{/* Header */}
				<div className='h-[23px] rounded-b-[5px] bg-[#7A86C2] flex items-center justify-center'>
					<span className='text-[10px] font-bold text-white'>Выполнено</span>
				</div>

				{/* Content */}
				<div className='flex h-[calc(100%-23px)]'>
					{['Тип', 'Дата', 'Время'].map(label => (
						<div
							key={label}
							className='flex flex-1 flex-col items-center justify-center border-r last:border-r-0 border-black/10'
						>
							<span className='text-[10px] text-black/60'>{label}</span>
							<div className='mt-0.5 w-[26px] h-[20px] rounded-[4px] flex items-center justify-center'>
								<span className='text-[10px] text-black'>-</span>
							</div>
						</div>
					))}
				</div>
			</div>

			{/* Запланировано */}
			<div className='w-[150px] h-[80px] rounded-[5px] border-2 border-[#6F86FF]'>
				{/* Header */}
				<div className='h-[23px] rounded-b-[5px] bg-[#6F86FF] flex items-center justify-center'>
					<span className='text-[10px] font-bold text-white'>
						Запланировано
					</span>
				</div>

				{/* Content */}
				<div className='flex h-[calc(100%-23px)]'>
					{['Тип', 'Дата', 'Время'].map(label => (
						<div
							key={label}
							className='flex flex-1 flex-col items-center justify-center border-r last:border-r-0 border-black/10'
						>
							<span className='text-[10px] text-black/60'>{label}</span>
							<div className='mt-0.5 w-[26px] h-[20px] rounded-[4px] flex items-center justify-center'>
								<span className='text-[10px] text-black'>-</span>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default ClientInfoDate
