import { useState } from 'react'
import LoginIcon from '../../assets/svg/logo.svg?react'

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
					// внутри поля
					'top-1/2 -translate-y-1/2 text-[12px]',
					// при фокусе / hover / значении — на бордер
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

const LoginScreen = ({ onLogin }) => {
	const [login, setLogin] = useState('')
	const [password, setPassword] = useState('')

	return (
		<div className='w-full h-screen flex items-center justify-center bg-white'>
			<div className='flex flex-col items-center gap-[18px]'>
				{/* Лого */}
				<div className='flex items-center gap-[6px]'>
					<LoginIcon />
				</div>

				{/* Форма */}
				<div className='flex flex-col gap-[10px] w-[220px]'>
					<FloatingInput label='Логин' value={login} onChange={setLogin} />

					<FloatingInput
						type='password'
						label='Пароль'
						value={password}
						onChange={setPassword}
					/>

					<button
						type='button'
						onClick={onLogin}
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
						Войти
					</button>
				</div>
			</div>
		</div>
	)
}

export default LoginScreen
