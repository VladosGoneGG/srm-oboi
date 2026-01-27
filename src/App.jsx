import { useDispatch, useSelector } from 'react-redux'

import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import LoginScreen from './components/LoginScreen/LoginScreen'
import ModalClientCreate from './components/ModalClientCreate/ModalClientCreate'
import VirtualCardsList from './components/VirtualCardsList/VirtualCardsList'

import { useCheckQuery } from './features/auth/authApi'
import { openCreate, openEdit } from './features/cardModal/cardModalSlice'
import { useGetAllCardsQuery } from './features/cards/cardApi'
import {
	selectCardsMeta,
	selectFilteredSortedCards,
} from './features/cards/cardSelectors'
import { useAutoScale } from './shared/hooks/useAutoScale'

function App() {
	useAutoScale(1350, 1.5)

	const dispatch = useDispatch()
	const token = useSelector(s => s.auth.token)
	const user = useSelector(s => s.auth.user)

	const { isLoading: isChecking } = useCheckQuery(undefined, {
		skip: !token,
		refetchOnMountOrArgChange: true,
	})

	useGetAllCardsQuery(undefined, {
		skip: !token || isChecking || !user,
		refetchOnFocus: false,
		refetchOnReconnect: false,
	})

	const cards = useSelector(selectFilteredSortedCards)
	const { isLoading: isCardsLoading } = useSelector(selectCardsMeta)

	if (!token) return <LoginScreen />
	if (isChecking || !user) return null

	return (
		<div className='w-full h-screen flex flex-col overflow-hidden'>
			<Header />

			{/* ✅ ВАЖНО: main НЕ скроллится. Скролл внутри VirtualCardsList */}
			<main className='flex-1 overflow-hidden' style={{ minHeight: 0 }}>
				<VirtualCardsList
					cards={cards}
					onCardClick={cardId => dispatch(openEdit({ cardId }))}
				/>

				{/* если захочешь потом спиннер - вот сюда */}
				{isCardsLoading ? null : null}
			</main>

			{/* футер fixed — оставляем как есть */}
			<Footer onCreate={() => dispatch(openCreate())} />
			<ModalClientCreate />
		</div>
	)
}

export default App
