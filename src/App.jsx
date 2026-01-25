import { useDispatch, useSelector } from 'react-redux'

import ClientMiniCard from './components/ClientMiniCard/ClientMiniCard'
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import LoginScreen from './components/LoginScreen/LoginScreen'
import ModalClientCreate from './components/ModalClientCreate/ModalClientCreate'

import { useCheckQuery } from './features/auth/authApi'
import { openCreate, openEdit } from './features/cardModal/cardModalSlice'
import { useGetAllCardsQuery } from './features/cards/cardApi'
import { selectAllCards, selectCardsMeta } from './features/cards/cardSelectors'
import { useAutoScale } from './shared/hooks/useAutoScale'

function App() {
	useAutoScale(1350)

	const dispatch = useDispatch()
	const token = useSelector(s => s.auth.token)

	const { isLoading: isChecking } = useCheckQuery(undefined, {
		skip: !token,
	})

	useGetAllCardsQuery(undefined, {
		skip: !token || isChecking,
		// чтобы меньше "шевелило" RTKQ-результат и модалку
		refetchOnFocus: false,
		refetchOnReconnect: false,
	})

	const cards = useSelector(selectAllCards)
	const { isLoading: isCardsLoading } = useSelector(selectCardsMeta)

	if (!token) return <LoginScreen onLogin={() => {}} />
	if (isChecking) return null

	return (
		<div className='w-full h-screen flex flex-col overflow-hidden'>
			<Header />

			<main className='flex-1 overflow-y-auto pt-2.5 px-2.5'>
				<div className='flex flex-col pb-6'>
					{cards.map(card => (
						<div
							key={card.id}
							onClick={() => {
								dispatch(openEdit({ cardId: card.id }))
							}}
						>
							<ClientMiniCard cardId={card.id} />
						</div>
					))}

					{isCardsLoading ? null : null}
				</div>
			</main>

			<Footer onCreate={() => dispatch(openCreate())} />

			<ModalClientCreate />
		</div>
	)
}

export default App
