import Camban from '../Camban/Camban'
import CitySearch from '../CitySearch/CitySearch'
import ClientType from '../ClientType/ClientType'
import DropAndInp from '../DropAndInp/DropAndInp'
import Manager from '../Menager/Menager'
import Sorting from '../Sorting/Sorting'
import Timing from '../Timing/Timing'

const TopPanel = () => {
	return (
		<div className='w-[922px] h-[50px] flex justify-start items-center  rounded-[10px] px-[5px] gap-[6px] bg-[#576BC7] shadow-[0_0_10px_0_rgba(0,0,0,0.15)]'>
			<Timing />

			<Sorting />
			<div className='relative h-[25px] w-[2px] top-[7px] left-[3px] bg-[#7188F2]'></div>
			<Manager />
			<Camban />
			<CitySearch />
			<ClientType />
			<DropAndInp />
		</div>
	)
}

export default TopPanel
