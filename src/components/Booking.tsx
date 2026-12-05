import Cal, { getCalApi } from '@calcom/embed-react'
import { useEffect } from 'react'

/**
 * Cal.com inline booking for the free intro. Loaded lazily, only when contact.calLink is set.
 * Availability, Google Calendar sync and the booking questions all live in Jaap's Cal.com account.
 */
export default function Booking({ calLink }: { calLink: string }) {
  useEffect(() => {
    getCalApi().then((cal) =>
      cal('ui', {
        hideEventTypeDetails: false,
        layout: 'month_view',
        cssVarsPerTheme: { light: { 'cal-brand': 'rgb(11 11 11)' }, dark: { 'cal-brand': 'rgb(157 179 154)' } },
      }),
    )
  }, [])
  return (
    <Cal
      calLink={calLink}
      style={{ width: '100%', minHeight: 640, overflow: 'auto' }}
      config={{ layout: 'month_view', theme: 'light' }}
    />
  )
}
