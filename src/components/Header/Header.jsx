import Menu from '../Menu/Menu'
import TopPanel from '../TopPanel/TopPanel'

const Header = () => {
	return (
		<header className='w-full h-[50px] flex justify-between items-center top-2.5 p-2.5 relative'>
			<Menu />
			<TopPanel />
		</header>
	)
}

export default Header
