import { type FormEvent, useMemo, useState } from 'react'
import { site } from '../config/site'
import { copy } from '../content/de'

type Fields = {
  name: string
  company: string
  email: string
  intent: string
  message: string
}

const empty: Fields = {
  name: '',
  company: '',
  email: '',
  intent: copy.formIntentUnsure,
  message: '',
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function compose(fields: Fields) {
  return [
    `Name: ${fields.name}`,
    `Unternehmen: ${fields.company}`,
    `E-Mail: ${fields.email}`,
    `Vorhaben: ${fields.intent}`,
    '',
    fields.message,
  ].join('\n')
}

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(empty)
  const [error, setError] = useState('')
  const [status, setStatus] = useState('')
  const [draft, setDraft] = useState('')
  const hasMailbox = site.contactEmail.trim().length > 0

  const mailto = useMemo(() => {
    if (!hasMailbox) return ''
    const subject = encodeURIComponent(`${site.name} — Gespräch`)
    const body = encodeURIComponent(compose(fields))
    return `mailto:${site.contactEmail}?subject=${subject}&body=${body}`
  }, [fields, hasMailbox])

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }))
    setError('')
    setStatus('')
  }

  function validate() {
    if (!fields.name.trim() || !fields.email.trim() || !fields.message.trim()) {
      setError(copy.formRequired)
      return false
    }
    if (!isEmail(fields.email.trim())) {
      setError(copy.formInvalidEmail)
      return false
    }
    setError('')
    return true
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!validate()) return

    const text = compose(fields)
    setDraft(text)

    if (hasMailbox) {
      window.location.href = mailto
      setStatus(copy.formMailOpened)
      return
    }

    try {
      await navigator.clipboard.writeText(text)
      setStatus(copy.formCopied)
    } catch {
      setStatus(copy.formCopyFailed)
    }
  }

  async function copyDraft() {
    if (!validate()) return
    const text = compose(fields)
    setDraft(text)
    try {
      await navigator.clipboard.writeText(text)
      setStatus(copy.formCopied)
    } catch {
      setStatus(copy.formCopyFailed)
    }
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      {!hasMailbox ? <p className="form-note">{copy.contactPending}</p> : null}

      <div className="form-grid">
        <label>
          <span>{copy.formName}</span>
          <input
            name="name"
            autoComplete="name"
            required
            value={fields.name}
            onChange={(event) => update('name', event.target.value)}
          />
        </label>
        <label>
          <span>{copy.formCompany}</span>
          <input
            name="company"
            autoComplete="organization"
            value={fields.company}
            onChange={(event) => update('company', event.target.value)}
          />
        </label>
        <label>
          <span>{copy.formEmail}</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            value={fields.email}
            onChange={(event) => update('email', event.target.value)}
          />
        </label>
        <label>
          <span>{copy.formIntent}</span>
          <select
            name="intent"
            value={fields.intent}
            onChange={(event) => update('intent', event.target.value)}
          >
            <option>{copy.formIntentFound}</option>
            <option>{copy.formIntentScale}</option>
            <option>{copy.formIntentUnsure}</option>
          </select>
        </label>
      </div>

      <label className="form-message">
        <span>{copy.formMessage}</span>
        <textarea
          name="message"
          rows={5}
          required
          value={fields.message}
          onChange={(event) => update('message', event.target.value)}
        />
      </label>

      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}
      {status ? (
        <p className="form-status" role="status">
          {status}
        </p>
      ) : null}

      <div className="form-actions">
        <button className="btn btn-primary" type="submit">
          {hasMailbox ? copy.formSubmit : copy.formCopy}
        </button>
        {hasMailbox ? (
          <button className="btn btn-ghost" type="button" onClick={copyDraft}>
            {copy.formCopy}
          </button>
        ) : null}
      </div>

      {draft && status === copy.formCopyFailed ? (
        <label className="form-draft">
          <span>Nachricht</span>
          <textarea readOnly rows={6} value={draft} />
        </label>
      ) : null}
    </form>
  )
}
