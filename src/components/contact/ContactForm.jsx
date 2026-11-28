import { useState } from 'react'
import { BUSINESS } from '../../seo/site.js'
import { WEB3FORMS_ACCESS_KEY } from '../../utils/constants.js'

const ENDPOINT = 'https://api.web3forms.com/submit'

const fieldClassName =
  'w-full min-w-0 rounded-md border border-dark/10 bg-light px-4 py-3 text-dark outline-none placeholder:text-muted focus:border-primary/50'

// Sends enquiries to BUSINESS.email through Web3Forms (see constants.js).
// action/method are a fallback so the form still posts if JavaScript hasn't loaded.
export default function ContactForm() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))

    // Honeypot: hidden from people, so only bots tick it. Pretend it worked.
    if (data.botcheck) {
      form.reset()
      setStatus('sent')
      return
    }

    if (!WEB3FORMS_ACCESS_KEY) {
      console.error('Contact form: WEB3FORMS_ACCESS_KEY is empty in src/utils/constants.js')
      setStatus('error')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, subject: `New website enquiry from ${data.name}` }),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok || !result.success) {
        throw new Error(result.message ?? result.body?.message ?? `HTTP ${response.status}`)
      }
      form.reset()
      setStatus('sent')
    } catch (error) {
      console.error('Contact form failed to send:', error)
      setStatus('error')
    }
  }

  return (
    <form
      action={ENDPOINT}
      method="POST"
      onSubmit={handleSubmit}
      className="grid min-w-0 grid-cols-1 gap-4 rounded-lg border border-dark/10 bg-white p-4 sm:p-6 md:grid-cols-2 md:p-8"
    >
      <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
      <input type="hidden" name="from_name" value="Payiani Technologies Website" />
      <input type="hidden" name="subject" value="New enquiry from the Payiani Technologies website" />
      <div className="hidden" aria-hidden="true">
        <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="grid min-w-0 gap-2 text-sm text-dark">
        Name
        <input className={fieldClassName} type="text" name="name" autoComplete="name" required />
      </label>
      <label className="grid min-w-0 gap-2 text-sm text-dark">
        Email
        <input className={fieldClassName} type="email" name="email" autoComplete="email" required />
      </label>
      <label className="grid min-w-0 gap-2 text-sm text-dark md:col-span-2">
        Message
        <textarea className={`${fieldClassName} resize-y`} name="message" rows="5" required />
      </label>

      <div className="flex flex-col gap-4 md:col-span-2 md:flex-row md:items-center">
        <button
          className="inline-flex w-full shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-primary/30 bg-primary px-4 py-3 font-medium text-dark transition duration-200 hover:-translate-y-0.5 hover:border-primary/60 disabled:cursor-wait disabled:opacity-70 disabled:hover:translate-y-0 md:w-fit md:px-6"
          type="submit"
          disabled={status === 'sending'}
        >
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>

        <p className="text-sm leading-6" role="status" aria-live="polite">
          {status === 'sent' ? (
            <span className="text-green-700">Thank you! Your message has been sent. We’ll get back to you soon.</span>
          ) : null}
          {status === 'error' ? (
            <span className="text-red-700">
              Sorry, your message couldn’t be sent. Please try again or email us at{' '}
              <a className="font-medium underline" href={`mailto:${BUSINESS.email}`}>
                {BUSINESS.email}
              </a>
              .
            </span>
          ) : null}
        </p>
      </div>
    </form>
  )
}
