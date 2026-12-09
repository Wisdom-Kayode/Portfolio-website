'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Linkedin, Mail, X } from 'lucide-react'

type ContactAvatarProps = {
  portrait: string
  email: string
  linkedin: string
}

export default function ContactAvatar({ portrait, email, linkedin }: ContactAvatarProps) {
  const [open, setOpen] = useState(false)
  const launcher = useRef<HTMLButtonElement>(null)

  function close() {
    setOpen(false)
    launcher.current?.focus()
  }

  return (
    <div className="portfolio-contact" onKeyDown={event => {
      if (event.key === 'Escape' && open) close()
    }}>
      <button
        ref={launcher}
        className="contact-launcher"
        type="button"
        aria-expanded={open}
        aria-controls="avatar-contact"
        onClick={() => setOpen(!open)}
      >
        <span className="contact-avatar">
          <Image src={portrait} alt="" width={1254} height={1254} sizes="40px" />
        </span>
        <span>Say hello</span>
      </button>
      <section className="contact-panel" id="avatar-contact" aria-labelledby="avatar-contact-title" hidden={!open}>
        <div className="contact-heading">
          <h2 id="avatar-contact-title">Get in touch</h2>
          <button type="button" className="contact-close" aria-label="Close contact options" onClick={close}>
            <X size={20} />
          </button>
        </div>
        <ul>
          <li>
            <a href={email}>
              <Mail size={18} aria-hidden="true" />
              <span><strong>Email me</strong><small>{email.replace('mailto:', '')}</small></span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href={linkedin}>
              <Linkedin size={18} aria-hidden="true" />
              <span><strong>Find me on LinkedIn</strong></span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </li>
        </ul>
      </section>
    </div>
  )
}
