import ModalCenterCharacteristics from '../ModalCenterCharacteristics/ModalCenterCharacteristics'
import ModalCenterDescr from '../ModalCenterDescr/ModalCenterDescr'
import ModalCenterDocuments from '../ModalCenterDocuments/ModalCenterDocuments'

const ModalCenter = () => {
	return (
		<div className='w-full max-w-[555px] flex flex-col'>
			<div className='bg-white flex flex-col w-[555px] h-[465px] p-[5px] rounded-[5px] gap-[5px]'>
				<ModalCenterDescr />
				<ModalCenterDocuments />
				<ModalCenterCharacteristics />
			</div>
		</div>
	)
}

export default ModalCenter
