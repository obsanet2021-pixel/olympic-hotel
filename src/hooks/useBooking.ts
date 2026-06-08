import { useState } from 'react'
import type { BookingFormValues } from '@/types'

const defaultValues: BookingFormValues = {
  checkIn: '',
  checkOut: '',
  guests: 2,
  roomId: undefined,
}

/**
 * Manages booking form state with validation helpers.
 *
 * Usage:
 *   const { values, update, isValid, nights } = useBooking()
 */
export function useBooking() {
  const [values, setValues] = useState<BookingFormValues>(defaultValues)

  const update = (field: keyof BookingFormValues, value: string | number) => {
    setValues(prev => ({ ...prev, [field]: value }))
  }

  const reset = () => setValues(defaultValues)

  // How many nights between check-in and check-out
  const nights = (() => {
    if (!values.checkIn || !values.checkOut) return 0
    const diff = new Date(values.checkOut).getTime() - new Date(values.checkIn).getTime()
    return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)))
  })()

  const isValid =
    Boolean(values.checkIn) &&
    Boolean(values.checkOut) &&
    nights > 0

  // Minimum check-out date (day after check-in)
  const minCheckOut = values.checkIn
    ? new Date(new Date(values.checkIn).getTime() + 86400000).toISOString().split('T')[0]
    : ''

  // Today formatted as YYYY-MM-DD for min check-in
  const today = new Date().toISOString().split('T')[0]

  return { values, update, reset, nights, isValid, minCheckOut, today }
}