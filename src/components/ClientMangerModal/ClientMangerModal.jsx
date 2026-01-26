import { useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import ColorsModal from '../../assets/svg/colorsmodal.svg?react'
import CambanModalMenu from '../CambanModalMenu/CambanModalMenu'
import ModalMagerMenu from '../ModalMagerMenu/ModalMagerMenu'

import {
	setManager,
	setStatusCard,
} from '../../features/cardModal/cardModalSlice'
import { useGetUsersQuery } from '../../features/users/usersApi'

const ClientMangerModal = () => {
	const dispatch = useDispatch()

	const managerId = useSelector(s => s.cardModal.managerId)
	const managerName = useSelector(s => s.cardModal.managerName)
	const statusCard = useSelector(s => s.cardModal.statusCard)

	const { data: users = [] } = useGetUsersQuery()

	const systemUsers = useMemo(() => {
		const list = users
			.map(u => {
				const name = `${u?.first_name || ''} ${u?.last_name || ''}`.trim()
				if (!name) return null
				// ✅ id пока нет — делаем стабильный id из имени
				return { id: `name:${name.toLowerCase()}`, name }
			})
			.filter(Boolean)

		// ✅ если менеджер уже выбран в cardModal, но его нет в списке — добавим
		if ((managerName || '').trim()) {
			const exists = list.some(
				x => x.name.toLowerCase() === managerName.trim().toLowerCase(),
			)
			if (!exists) {
				const n = managerName.trim()
				list.unshift({ id: managerId ?? `name:${n.toLowerCase()}`, name: n })
			}
		}

		return list
	}, [users, managerId, managerName])

	return (
		<div className='w-full flex flex-col  '>
			<div className='flex flex-row items-center justify-center gap-[4px] p-[5px]'>
				<CambanModalMenu
					value={statusCard}
					onChange={v => dispatch(setStatusCard(v))}
					title='Новый'
					widthClass='w-[120px]'
					heightClass='h-[20px]'
				/>

				<div className='w-[120px] h-[20px] flex-col justify-center items-center bg-[#EDF2F6]'>
					<p className='text-[8px] text-center font-semibold'>
						Перспективность
					</p>
					<ColorsModal />
				</div>
			</div>

			<div className='flex items-center px-1  '>
				<ModalMagerMenu
					options={systemUsers}
					valueId={managerId}
					valueName={managerName}
					onChange={val => dispatch(setManager(val))}
					widthClass='w-[260px]'
					heightClass='h-[35px]'
				/>
			</div>
		</div>
	)
}

export default ClientMangerModal
