import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { store } from './store/store.js'

createRoot(document.getElementById('root')).render(
	<StrictMode>
		<Provider store={store}>
			<BrowserRouter>
				<div id='app-scale'>
					<div id='app-scale-inner'>
						<App />
					</div>
				</div>
			</BrowserRouter>
		</Provider>
	</StrictMode>,
)
