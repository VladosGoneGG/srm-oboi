export function getGreetingByTime(date = new Date()) {
	const hour = date.getHours()

	if (hour >= 5 && hour < 12) return 'Доброе утро'
	if (hour >= 12 && hour < 18) return 'Добрый день'
	if (hour >= 18 && hour < 0) return 'Добрый вечер'
	return 'Доброй ночи'
}
