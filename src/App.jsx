import ClientMiniCard from './components/ClientMiniCard/ClientMiniCard'
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'

function App() {
	return (
		<div className='w-full h-screen flex flex-col overflow-hidden '>
			<Header />

			<main className='flex-1 overflow-y-auto pt-2.5 px-2.5'>
				<div className='flex flex-col  pb-6'>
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
