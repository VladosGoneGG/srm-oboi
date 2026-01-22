import Menu from '../Menu/Menu'
import TopPanel from '../TopPanel/TopPanel'

const Header = () => {
	return (
		<header
			className={[
				'relative z-50 w-full h-[60px] flex justify-between items-center px-2.5 pt-2.5 ',
				'transition-all duration-200 bg-white shadow-lg shadow-white',
			].join(' ')}
		>
			<Menu />
			<TopPanel />
		</header>
	)
}

export default Header
