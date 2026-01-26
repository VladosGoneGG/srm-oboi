import { useDispatch, useSelector } from 'react-redux'

import ClientMiniCard from './components/ClientMiniCard/ClientMiniCard'
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import LoginScreen from './components/LoginScreen/LoginScreen'
import ModalClientCreate from './components/ModalClientCreate/ModalClientCreate'

import { useCheckQuery } from './features/auth/authApi'
import { openCreate, openEdit } from './features/cardModal/cardModalSlice'
import { useGetAllCardsQuery } from './features/cards/cardApi'
import {
	selectCardsMeta,
	selectFilteredSortedCards,
} from './features/cards/cardSelectors'
import { useAutoScale } from './shared/hooks/useAutoScale'

function App() {
	useAutoScale(1350)

	const dispatch = useDispatch()
	const token = useSelector(s => s.auth.token)
	const user = useSelector(s => s.auth.user)

	// ✅ check делаем всегда когда есть token (это ок)
	const { isLoading: isChecking } = useCheckQuery(undefined, {
		skip: !token,
		refetchOnMountOrArgChange: true,
	})

	useGetAllCardsQuery(undefined, {
		skip: !token || isChecking || !user, // ✅ не грузим карточки пока user не подтянулся
		refetchOnFocus: false,
		refetchOnReconnect: false,
	})

	// ✅ теперь карточки берём уже отфильтрованные
	const cards = useSelector(selectFilteredSortedCards)
	const { isLoading: isCardsLoading } = useSelector(selectCardsMeta)

	// ✅ нет токена — логин
	if (!token) return <LoginScreen />

	// ✅ есть токен, но user ещё не пришёл — ждём check (без пустых данных)
	if (isChecking || !user) return null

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
