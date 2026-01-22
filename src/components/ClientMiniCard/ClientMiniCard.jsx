import ClientInfoDate from '../ClientInfoDate/ClientInfoDate'
import ClientInfoMini from '../ClientInfoMini/ClientInfoMini'
import ClientInfoNds from '../ClientInfoNds/ClientInfoNds'
import ClientInfoPay from '../ClientInfoPay/ClientInfoPay'
import ClientInfoPlace from '../ClientInfoPlace/ClientInfoPlace'
import ClientInfoStatus from '../ClientInfoStatus/ClientInfoStatus'

const ClientMiniCard = () => {
	return (
		<div className='w-full  h-[90px] px-1.5 mb-1.5 py-2.5 flex flex-row justify-start items-center bg-[#EDF2F6] hover:bg-white rounded-[10px] gap-2.5 hover:shadow-[0_0_5px_0_rgba(0,0,0,0.15)] transition-all duration-150 ease-in-out'>
			<ClientInfoMini />
			<ClientInfoPlace />
			<ClientInfoNds />
			<ClientInfoDate />
			<ClientInfoStatus />
			<ClientInfoPay />
		</div>
	)
}

export default ClientMiniCard
