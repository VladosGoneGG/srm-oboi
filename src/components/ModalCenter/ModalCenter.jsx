import ModalCenterCharacteristics from '../ModalCenterCharacteristics/ModalCenterCharacteristics'
import ModalCenterDescr from '../ModalCenterDescr/ModalCenterDescr'
import ModalCenterDocuments from '../ModalCenterDocuments/ModalCenterDocuments'
import ModalSaveСhanges from '../ModalSaveСhanges/ModalSaveСhanges'

const ModalCenter = () => {
	return (
		<div className='w-full max-w-[555px] flex flex-col'>
			<div className='bg-white flex flex-col w-[555px] h-[465px] p-[5px] rounded-[5px] gap-[5px]'>
				<div className='flex flex-col gap-[5px] flex-1'>
					<ModalCenterDescr />
					<ModalCenterDocuments />
					<ModalCenterCharacteristics />
				</div>
				<ModalSaveСhanges />
			</div>
		</div>
	)
}

export default ModalCenter
