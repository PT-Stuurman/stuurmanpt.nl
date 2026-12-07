import Cal, { getCalApi } from '@calcom/embed-react'
import { useEffect } from 'react'
import { trackEvent } from '../track'

/*
 * Brand colours for inside the Cal.com iframe. CSS variables can't cross into the iframe,
 * so these mirror the tokens in tokens.css as rgb() values: sage 157 179 154, black 11 11 11, white 255 255 255.
 */
const sage = 'rgb(157 179 154)'
const black = 'rgb(11 11 11)'
const white = 'rgb(255 255 255)'
const vars = {
  'cal-bg': sage,
  'cal-bg-muted': sage,
  'cal-bg-subtle': 'rgb(176 195 173)',
  'cal-bg-emphasis': 'rgb(176 195 173)',
  'cal-bg-inverted': black,
  'cal-border': 'rgb(11 11 11 / 0.25)',
  'cal-border-subtle': 'rgb(11 11 11 / 0.15)',
  'cal-border-emphasis': black,
  'cal-border-booker': 'transparent',
  'cal-border-booker-width': '0px',
  'cal-text': black,
  'cal-text-emphasis': black,
  'cal-text-default': black,
  'cal-text-subtle': 'rgb(11 11 11 / 0.7)',
  'cal-text-muted': 'rgb(11 11 11 / 0.6)',
  'cal-brand': black,
  'cal-brand-emphasis': black,
  'cal-brand-text': white,
  'cal-radius': '0px',
}

/**
 * Cal.com inline booking for the free intro, styled to sit inside the site's sage panel.
 * Availability, Google Calendar sync and the booking questions all live in Jaap's Cal.com account.
 */
export default function Booking({ calLink }: { calLink: string }) {
  useEffect(() => {
    getCalApi().then((cal) => {
      cal('ui', {
        theme: 'light',
        hideEventTypeDetails: true,
        layout: 'month_view',
        cssVarsPerTheme: { light: vars, dark: vars },
      })
      // Funnel: calendar shown, booking done. No names or emails are sent.
      cal('on', { action: 'linkReady', callback: () => trackEvent('calendar loaded') })
      cal('on', { action: 'bookingSuccessfulV2', callback: () => trackEvent('intro booked') })
    })
  }, [])
  return (
    <Cal
      calLink={calLink}
      style={{ width: '100%', minHeight: 560, overflow: 'auto' }}
      config={{ layout: 'month_view', theme: 'light' }}
    />
  )
}
