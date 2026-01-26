import NoS from '../../assets/svg/no.svg?react'
import YeS from '../../assets/svg/yes.svg?react'

// статусы → цвет
const DEFAULT_STATUSES = [
	{ label: 'Новый', dot: '#FFBE30' },
	{ label: 'Переговоры', dot: '#FFBE30' },
	{ label: 'Тестирует ИС', dot: '#22B009' },
	{ label: 'Уже клиент', dot: '#C670EE' },
	{ label: 'Отказ', dot: '#BEC5E8' },
	{ label: 'Забытый', dot: '#E7464F' },
	{ label: 'На паузе', dot: '#343434' },
	{ label: 'Черный список', dot: '#343434' },
	{ label: 'Закрылись', dot: '#BEC5E8' },
	{ label: 'Напрямую', dot: '#BEC5E8' },
]

const getStatusColor = status =>
	DEFAULT_STATUSES.find(s => s.label === status)?.dot || '#BEC5E8'

const ClientInfoStatus = ({ card }) => {
	const status = card?.statusCard || 'Новый'
	const statusColor = getStatusColor(status)

	// ✅ из модалки (params)
	const hasContract = card?.params?.Документы?.includes('Договор')
	const hasEdo = card?.params?.Документы?.includes('ЭДО')

	return (
		<div className='w-full max-w-[120px] h-[80px] flex flex-col font-family-noto gap-[5px]'>
			{/* статус */}
			<div
				className='flex justify-center items-center border-[2px] h-[20px] rounded-[5px]'
				style={{ borderColor: statusColor }}
			>
				<p className='text-[10px] font-bold mt-[1px]'>{status}</p>
			</div>

			<div className='flex flex-col items-start justify-between px-[5px] gap-[3px]'>
				<div className='w-full flex flex-row justify-between'>
					<p className='text-[10px]'>Договор</p>
					{hasContract ? <YeS /> : <NoS />}
				</div>

				<div className='w-full flex flex-row justify-between'>
					<p className='text-[10px]'>Эдо</p>
					{hasEdo ? <YeS /> : <NoS />}
				</div>

				<div className='w-full flex flex-row justify-between'>
					<p className='text-[10px]'>Подключен к ИС</p>
					<NoS />
				</div>
			</div>
		</div>
	)
}

export default ClientInfoStatus
