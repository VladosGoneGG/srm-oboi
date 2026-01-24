import { useMemo, useState } from 'react'
import DocCheckbox from '../DocCheckbox/DocCheckbox'

const Column = ({ title, children }) => {
	return (
		<div className='relative w-[175px] h-[87px] mt-[5px] border border-[#E6EAF2] rounded-[2px]'>
			{/* Заголовок */}
			<span className='absolute -top-[5px] left-[10px] bg-white px-[4px] text-[8px] text-[#7188F2] leading-none'>
				{title}
			</span>

			{/* Контент — отступ сверху, чтобы не налезать на заголовок */}
			<div className='w-full h-full pt-[8px]'>{children}</div>
		</div>
	)
}

const ModalCenterDocuments = () => {
	const initial = useMemo(
		() => ({
			vat1: false,
			usn61: false,
			usn151: false,
			vat2: false,
			usn62: false,
			usn152: false,
			contract: false,
			edo: false,
		}),
		[],
	)

	const [v, setV] = useState(initial)
	const t = key => setV(s => ({ ...s, [key]: !s[key] }))

	return (
		<div className='w-full flex flex-row justify-between items-center gap-[5px]'>
			<Column title='Loymina'>
				<ul className='w-full h-[65px] px-[14px] flex flex-col justify-between items-start text-[12px]'>
					<li className='w-full flex justify-between items-center'>
						<p>НДС 20%</p>
						<DocCheckbox checked={v.vat1} onToggle={() => t('vat1')} />
					</li>
					<li className='w-full flex justify-between items-center'>
						<p>УСН 6%</p>
						<DocCheckbox checked={v.usn61} onToggle={() => t('usn61')} />
					</li>
					<li className='w-full flex justify-between items-center'>
						<p>УСН 15%</p>
						<DocCheckbox checked={v.usn151} onToggle={() => t('usn151')} />
					</li>
				</ul>
			</Column>

			<Column title='Milassa'>
				<ul className='w-full h-[65px] px-[14px] flex flex-col justify-between items-start text-[12px]'>
					<li className='w-full flex justify-between items-center'>
						<p>НДС 20%</p>
						<DocCheckbox checked={v.vat2} onToggle={() => t('vat2')} />
					</li>
					<li className='w-full flex justify-between items-center'>
						<p>УСН 6%</p>
						<DocCheckbox checked={v.usn62} onToggle={() => t('usn62')} />
					</li>
					<li className='w-full flex justify-between items-center'>
						<p>УСН 15%</p>
						<DocCheckbox checked={v.usn152} onToggle={() => t('usn152')} />
					</li>
				</ul>
			</Column>

			<Column title='Документы'>
				<ul className='w-full h-[40px] px-[14px] flex flex-col justify-between items-start text-[12px]'>
					<li className='w-full flex justify-between items-center'>
						<p>Договор</p>
						<DocCheckbox checked={v.contract} onToggle={() => t('contract')} />
					</li>
					<li className='w-full flex justify-between items-center'>
						<p>ЭДО</p>
						<DocCheckbox checked={v.edo} onToggle={() => t('edo')} />
					</li>
				</ul>
			</Column>
		</div>
	)
}

export default ModalCenterDocuments
