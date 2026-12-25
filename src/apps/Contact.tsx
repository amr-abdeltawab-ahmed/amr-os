import { Copy, ExternalLink, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { contact, profile } from '../content'
import { copyText } from '../lib/clipboard'
import { notify } from '../store/notifications'

const empty = { name: '', email: '', message: '' }
type Fields = typeof empty

function validate(f: Fields): Partial<Fields> {
  const errors: Partial<Fields> = {}
  if (!f.name.trim()) errors.name = 'Add your name so I know who is writing.'
  if (!/^\S+@\S+\.\S+$/.test(f.email)) errors.email = 'Enter an email address I can reply to.'
  if (f.message.trim().length < 10) errors.message = 'Write a sentence or two about what you need.'
  return errors
}

async function copy(text: string, what: string) {
  const copied = await copyText(text)
  if (copied) notify(`${what} copied`, 'Ready to paste.', 'success')
  else notify('Copy was blocked', `Your browser did not allow it. My email is ${contact.email}`, 'error')
}

function AddressBook() {
  const row = 'border-b border-hair py-3'
  return (
    <aside className="shrink-0 border-b-2 border-line bg-tray p-5 @2xl:w-72 @2xl:border-r-2 @2xl:border-b-0">
      <h3 className="headline m-0 text-head">Get in touch</h3>
      <p className="m-0 mt-2 leading-snug text-soft">{contact.blurb}</p>
      <div className={row}>
        <p className="m-0 font-semibold">Email</p>
        <p className="m-0 break-all"><a className="link" href={`mailto:${contact.email}`}>{contact.email}</a></p>
        <button type="button" className="key mt-3 w-full" onClick={() => copy(contact.email, 'Email address')}>
          <Copy size={16} /> Copy email
        </button>
      </div>
      {contact.linkedin && (
        <div className={row}>
          <p className="m-0 font-semibold">LinkedIn</p>
          <a className="link text-ui break-all" href={contact.linkedin.url} target="_blank" rel="noreferrer">
            {contact.linkedin.label}
          </a>
        </div>
      )}
      {contact.github && (
        <div className="pt-3">
          <p className="m-0 font-semibold">GitHub</p>
          <a className="link text-ui break-all" href={contact.github.url} target="_blank" rel="noreferrer">
            {contact.github.user}
          </a>
        </div>
      )}
    </aside>
  )
}

/** There is no mail server, so the form prepares a draft for the visitor's own mail app. */
export default function Contact() {
  const [fields, setFields] = useState(empty)
  const [errors, setErrors] = useState<Partial<Fields>>({})
  const [ready, setReady] = useState(false)

  const subject = `Hello from ${fields.name.trim()}`
  const body = `${fields.message.trim()}\n\n${fields.name.trim()}\n${fields.email.trim()}`
  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate(fields)
    setErrors(found)
    const [first] = Object.keys(found)
    if (first) return document.getElementById(`contact-${first}`)?.focus()
    setReady(true)
  }

  const input = (key: keyof Fields, label: string, type: 'text' | 'email' | 'textarea') => {
    const props = {
      id: `contact-${key}`,
      value: fields[key],
      'aria-invalid': !!errors[key],
      'aria-describedby': errors[key] ? `contact-${key}-error` : undefined,
      onChange: (e: { target: { value: string } }) => {
        setFields({ ...fields, [key]: e.target.value })
        setErrors({ ...errors, [key]: undefined })
      },
    }
    return (
      <div className={type === 'textarea' ? 'flex flex-1 flex-col' : ''}>
        <label htmlFor={props.id} className="mb-1 block font-medium">{label}</label>
        {type === 'textarea' ? (
          <textarea {...props} rows={5} className="field min-h-32 flex-1 resize-none" />
        ) : (
          <input {...props} type={type} autoComplete={key} className="field h-11" />
        )}
        {errors[key] && <p id={`contact-${key}-error`} className="m-0 mt-1 text-ui text-danger">{errors[key]}</p>}
      </div>
    )
  }

  return (
    <div className="scroll flex h-full flex-col overflow-auto @2xl:flex-row">
      <AddressBook />
      {ready ? (
        <div className="flex flex-1 flex-col p-5 @2xl:p-6">
          <h3 className="headline m-0 text-head">Ready to send</h3>
          <p className="m-0 mt-2">Your draft is below. Open it in your mail app and press send there.</p>
          <div className="mt-4 rounded-md border-2 border-line bg-tray p-4 leading-normal">
            <p className="m-0 border-b border-hair pb-2">To: {contact.email}<br />Subject: {subject}</p>
            <p className="m-0 mt-3 break-words whitespace-pre-wrap">{body}</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <a className="key key-primary" href={mailto}><ExternalLink size={16} /> Open in mail app</a>
            <button type="button" className="key" onClick={() => copy(body, 'Message')}><Copy size={16} /> Copy message</button>
            <button type="button" className="key" onClick={() => setReady(false)}>Edit</button>
          </div>
        </div>
      ) : (
        <form noValidate onSubmit={submit} className="flex flex-1 flex-col gap-4 p-5 @2xl:p-6">
          <p className="m-0 border-b border-hair pb-3 text-soft">To: {profile.name}</p>
          <div className="grid gap-4 @lg:grid-cols-2">
            {input('name', 'Your name', 'text')}
            {input('email', 'Your email', 'email')}
          </div>
          {input('message', 'Message', 'textarea')}
          <button type="submit" className="key key-primary shrink-0 self-start px-6"><Send size={16} /> Prepare email</button>
        </form>
      )}
    </div>
  )
}
