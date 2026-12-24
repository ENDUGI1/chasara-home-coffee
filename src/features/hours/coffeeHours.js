import { HOURS } from '../../data/site'
import { parseHour } from './clock'

const OPEN = parseHour(HOURS.coffeeOpen)
const CLOSE = parseHour(HOURS.coffeeClose)

export const isCoffeeOpen = (hour) => hour >= OPEN && hour < CLOSE
