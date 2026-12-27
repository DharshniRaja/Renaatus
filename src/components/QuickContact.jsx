import { MessageCircle, PhoneCall } from 'lucide-react'
import {
  contactPhoneDisplay,
  contactPhoneHref,
  contactWhatsAppHref,
} from '../data/contact'

export default function QuickContact() {
  return (
    <nav className="quick-contact" aria-label="Contact Renaatus">
      <a
        className="quick-contact__link quick-contact__link--call"
        href={contactPhoneHref}
        aria-label={`Call Renaatus at ${contactPhoneDisplay}`}
        title={`Call ${contactPhoneDisplay}`}
      >
        <PhoneCall aria-hidden="true" />
        <span>Call</span>
      </a>
      <a
        className="quick-contact__link quick-contact__link--whatsapp"
        href={contactWhatsAppHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Renaatus on WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageCircle aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </nav>
  )
}
