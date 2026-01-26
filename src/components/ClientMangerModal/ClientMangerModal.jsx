import { useDispatch, useSelector } from 'react-redux'

import ColorsModal from '../../assets/svg/colorsmodal.svg?react'
import CambanModalMenu from '../CambanModalMenu/CambanModalMenu'
import ModalMagerMenu from '../ModalMagerMenu/ModalMagerMenu'

import {
	setManager,
	setStatusCard,
} from '../../features/cardModal/cardModalSlice'

const ClientMangerModal = () => {
	const dispatch = useDispatch()

	const managerId = useSelector(s => s.cardModal.managerId)
	const managerName = useSelector(s => s.cardModal.managerName)

	// ✅ статус из модалки (redux)
	const statusCard = useSelector(s => s.cardModal.statusCard)

	// ✅ ВРЕМЕННО: пока нет справочника пользователей системы — показываем текущего юзера
	const currentUser = useSelector(s => s.auth.user)

	const systemUsers = currentUser
		? [
				{
					id: currentUser.id,
					name:
						`${currentUser.first_name || ''} ${currentUser.last_name || ''}`.trim() ||
						currentUser.login,
				},
			]
		: []

	return (
		<div className='w-full flex flex-col  '>
			<div className='flex flex-row items-center justify-center gap-[4px] p-[5px]'>
				{/* ✅ СТАТУС: теперь редактируется и хранится в redux */}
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
