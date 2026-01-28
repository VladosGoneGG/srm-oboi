import { useState } from 'react'
import LoginIcon from '../../assets/svg/logo.svg?react'
import { useLoginMutation } from '../../features/auth/authApi'

const FloatingInput = ({ type = 'text', label, value, onChange }) => {
	const hasValue = value.trim().length > 0

	return (
		<div className='relative w-full h-[32px] '>
			<input
				type={type}
				value={value}
				onChange={e => onChange(e.target.value)}
				className={[
					'h-[32px] w-full px-[10px]',
					'rounded-[6px] bg-white',
					'border border-[#C9D1F2]',
					'text-[12px] text-[#343434]',
					'outline-none',
					'transition-colors',
					'hover:border-[#6B74A6]',
					'focus:border-[#6B74A6]',
					'peer',
				].join(' ')}
			/>

			<span
				className={[
					'absolute left-[8px] px-[4px]',
					'bg-white text-[#A3AAD8] select-none pointer-events-none',
					'transition-all duration-150 ease-in-out',
					'top-1/2 -translate-y-1/2 text-[12px]',
					'peer-focus:top-[-6px] peer-focus:translate-y-0 peer-focus:text-[8px] peer-focus:text-[#6B74A6]',
					'peer-hover:top-[-6px] peer-hover:translate-y-0 peer-hover:text-[8px]',
					hasValue ? 'top-[-6px] translate-y-0 text-[8px] text-[#6B74A6]' : '',
				].join(' ')}
			>
				{label}
			</span>
		</div>
	)
}

const getErrText = err => {
	// RTKQ fetchBaseQuery обычно возвращает { status, data }
	if (!err) return ''
	const data = err?.data
	if (typeof data === 'string') return data
	return data?.message || data?.error || 'Ошибка входа'
}

const LoginScreen = ({ onLogin }) => {
	const [login, setLogin] = useState('')
	const [password, setPassword] = useState('')

	const [doLogin, { isLoading, error }] = useLoginMutation()

	const handleLogin = async () => {
		try {
			await doLogin({ login, password }).unwrap()
			onLogin?.()
		} catch (e) {
			// ошибка отобразится через error
		}
	}

	return (
		<div className='w-full h-[600px] mt-30 flex items-center justify-center bg-white'>
			<div className='flex flex-col items-center gap-[18px]'>
				{/* Лого */}
				<div className='flex items-center gap-[6px]'>
					<LoginIcon />
				</div>

				{/* Форма */}
				<form
					onSubmit={e => {
						e.preventDefault()
						if (!isLoading) handleLogin()
					}}
					className='flex flex-col gap-[10px] w-[220px]'
				>
					<FloatingInput label='Логин' value={login} onChange={setLogin} />

					<FloatingInput
						type='password'
						label='Пароль'
						value={password}
						onChange={setPassword}
					/>

					<button
						type='submit'
						disabled={isLoading}
						className='
      mt-[6px]
      h-[32px]
      rounded-[6px]
      bg-[#5B6FD6]
      text-[12px] font-semibold text-white
      hover:bg-[#6E82F0]
      active:opacity-80
      transition-all
      cursor-pointer
    '
					>
						{isLoading ? 'Вход...' : 'Войти'}
					</button>

					{error ? (
						<div className='text-[10px] text-red-500 -mt-[4px]'>
							{getErrText(error)}
						</div>
					) : null}
				</form>
			</div>
		</div>
	)
}

export default LoginScreen
