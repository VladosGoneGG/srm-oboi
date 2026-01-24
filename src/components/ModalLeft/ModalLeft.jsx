import ModalLeftAdres from '../ModalLeftAdres/ModalLeftAdres'
import ModalLeftContacts from '../ModalLeftContacts/ModalLeftContacts'
import ModalLeftFaces from '../ModalLeftFaces/ModalLeftFaces'

const ModalLeft = () => {
	return (
		<div className='w-full max-w-[270px] flex flex-col'>
			<div
				className='bg-white flex flex-col gap-[5px] w-[270px] h-[465px] px-[5px] py-[5px] overflow-y-auto overflow-x-hidden [&>*]:shrink-0 rounded-[5px]'
				onWheel={e => e.stopPropagation()}
			>
				<ModalLeftAdres />
				<ModalLeftFaces />
				<ModalLeftContacts />
			</div>
		</div>
	)
}

export default ModalLeft
