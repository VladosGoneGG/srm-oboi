import { useDispatch, useSelector } from 'react-redux'
import { toggleParam } from '../../features/cardModal/cardModalSlice'
import DocCheckbox from '../DocCheckbox/DocCheckbox'

const Column = ({ title, children }) => {
	return (
		<div className='relative w-[175px] h-[84px] mt-[5px] border border-[#E6EAF2] rounded-[2px]'>
			<span className='absolute -top-[5px] left-[10px] bg-white px-[4px] text-[8px] text-[#7188F2] leading-none'>
				{title}
			</span>
			<div className='w-full h-full pt-[8px]'>{children}</div>
		</div>
	)
}

const ModalCenterDocuments = () => {
	const dispatch = useDispatch()
	const params = useSelector(s => s.cardModal.params) || {
		Loymina: [],
		Milassa: [],
		Документы: [],
	}

	const has = (group, value) => (params[group] || []).includes(value)
	const t = (group, value) => dispatch(toggleParam({ group, value }))

	return (
		<div className='w-full flex flex-row justify-between items-center gap-[5px]'>
			<Column title='Loymina'>
				<ul className='w-full h-[65px] px-[14px] flex flex-col justify-between items-start text-[12px]'>
					<li className='w-full flex justify-between items-center'>
						<p>УСН 6%</p>
						<DocCheckbox
							checked={has('Loymina', 'УСН 6%')}
							onToggle={() => t('Loymina', 'УСН 6%')}
						/>
					</li>
					<li className='w-full flex justify-between items-center'>
						<p>УСН 15%</p>
						<DocCheckbox
							checked={has('Loymina', 'УСН 15%')}
							onToggle={() => t('Loymina', 'УСН 15%')}
						/>
					</li>
					<li className='w-full flex justify-between items-center'>
						<p>НДС 20%</p>
						<DocCheckbox
							checked={has('Loymina', 'НДС 20%')}
							onToggle={() => t('Loymina', 'НДС 20%')}
						/>
					</li>
				</ul>
			</Column>

			<Column title='Milassa'>
				<ul className='w-full h-[65px] px-[14px] flex flex-col justify-between items-start text-[12px]'>
					<li className='w-full flex justify-between items-center'>
						<p>УСН 6%</p>
						<DocCheckbox
							checked={has('Milassa', 'УСН 6%')}
							onToggle={() => t('Milassa', 'УСН 6%')}
						/>
					</li>
					<li className='w-full flex justify-between items-center'>
						<p>УСН 15%</p>
						<DocCheckbox
							checked={has('Milassa', 'УСН 15%')}
							onToggle={() => t('Milassa', 'УСН 15%')}
						/>
					</li>
					<li className='w-full flex justify-between items-center'>
						<p>НДС 20%</p>
						<DocCheckbox
							checked={has('Milassa', 'НДС 20%')}
							onToggle={() => t('Milassa', 'НДС 20%')}
						/>
					</li>
				</ul>
			</Column>

			<Column title='Документы'>
				<ul className='w-full h-[40px] px-[14px] flex flex-col justify-between items-start text-[12px]'>
					<li className='w-full flex justify-between items-center'>
						<p>Договор</p>
						<DocCheckbox
							checked={has('Документы', 'Договор')}
							onToggle={() => t('Документы', 'Договор')}
						/>
					</li>
					<li className='w-full flex justify-between items-center'>
						<p>ЭДО</p>
						<DocCheckbox
							checked={has('Документы', 'ЭДО')}
							onToggle={() => t('Документы', 'ЭДО')}
						/>
					</li>
				</ul>
			</Column>
		</div>
	)
}

export default ModalCenterDocuments
