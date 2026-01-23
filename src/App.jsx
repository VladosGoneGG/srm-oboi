import { useState } from 'react'
import ClientMiniCard from './components/ClientMiniCard/ClientMiniCard'
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import LoginScreen from './components/LoginScreen/LoginScreen'

function App() {
	const [isAuth, setIsAuth] = useState(false)

	// ⛔️ не авторизован — показываем логин
	if (!isAuth) {
		return <LoginScreen onLogin={() => setIsAuth(true)} />
	}

	// ✅ авторизован — всё как было
	return (
		<div className='w-full h-screen flex flex-col overflow-hidden'>
			<Header />

			<main className='flex-1 overflow-y-auto pt-2.5 px-2.5'>
				<div className='flex flex-col pb-6'>
					{Array.from({ length: 14 }).map((_, i) => (
						<ClientMiniCard key={i} />
					))}
				</div>
			</main>

			<Footer />
		</div>
	)
}

export default App
