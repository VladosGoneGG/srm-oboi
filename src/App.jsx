import ClientMiniCard from './components/ClientMiniCard/ClientMiniCard'
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'

function App() {
	return (
		<div className='w-full  min-h-screen flex flex-col   '>
			<Header />
			<main className='flex-1 px-2.5'>
				<ClientMiniCard />
			</main>
			<Footer />
		</div>
	)
}

export default App
