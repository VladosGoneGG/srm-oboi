const KEY = 'srm_auth_v1'

export function loadAuth() {
	try {
		const raw = localStorage.getItem(KEY)
		if (!raw) return { token: null, user: null }
		const data = JSON.parse(raw)
		return {
			token: data?.token ?? null,
			user: data?.user ?? null,
		}
	} catch {
		return { token: null, user: null }
	}
}

export function saveAuth({ token, user }) {
	try {
		localStorage.setItem(KEY, JSON.stringify({ token, user }))
	} catch {}
}

export function clearAuth() {
	try {
		localStorage.removeItem(KEY)
	} catch {}
}
