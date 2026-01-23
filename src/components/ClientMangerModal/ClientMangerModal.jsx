import ColorsModal from '../../assets/svg/colorsmodal.svg?react'
import CambanModalMenu from '../CambanModalMenu/CambanModalMenu'
import ModalMagerMenu from '../ModalMagerMenu/ModalMagerMenu'

const ClientMangerModal = () => {
	return (
		<div className='w-full flex flex-col  '>
			<div className='flex flex-row items-center justify-center gap-[4px] p-[5px]'>
				<CambanModalMenu />
				<div className='w-[120px] h-[20px] flex-col justify-center items-center bg-[#EDF2F6]'>
					<p className='text-[8px] text-center font-semibold'>
						Перспективность
					</p>
					<ColorsModal />
				</div>
			</div>
			<div className='flex items-center px-1  '>
				<ModalMagerMenu widthClass='w-[260px]' heightClass='h-[35px]' />
			</div>
		</div>
	)
}

export default ClientMangerModal
