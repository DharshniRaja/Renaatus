import { useEffect, useRef } from 'react'
import EnquiryForm from '../components/EnquiryForm'
import { initPageAnimations } from '../animations/gsap'
import VisualHeader from '../components/VisualHeader'
import RenaatusImage from '../components/RenaatusImage'
import {
  contactPhoneDisplay,
  contactPhoneHref,
  contactWhatsAppHref,
} from '../data/contact'

export default function Contact() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = initPageAnimations(ref.current)
    return () => ctx?.revert()
  }, [])

  return (
    <main ref={ref} className="inner-page contact-page">
      <VisualHeader
        eyebrow="Contact"
        title="Tell us what you are looking for."
        copy="A project, a partnership, Renacon materials or a home at Renaatus Varam — tell us what you need."
        image="/images/film/dining-view.jpg"
        alt="Renaatus architectural view"
      />
      <section className="contact-page__grid" data-reveal>
        <div className="contact-page__image">
          <RenaatusImage src="/images/varam/elevation-dusk.jpg" alt="Renaatus Varam in Coimbatore" />
        </div>
        <div className="contact-page__details">
        <h2>Prefer to speak directly?</h2>
        <p><a href={contactPhoneHref}>{contactPhoneDisplay}</a></p>
        <p><a href="mailto:hello@renaatus.com">hello@renaatus.com</a></p>
        <h3>Site office</h3>
        <address>Renaatus Realty, #32 Palakaatu Thottam Road, Ratnagiri Nagar, Vilankurichi, Coimbatore – 641035</address>
        <h3>Corporate office</h3>
        <address>Renaatus Projects Pvt Ltd., 139/2, 2nd Floor, Kodambakkam High Road, Nungambakkam, Chennai – 600034</address>
        <h3>Head office</h3>
        <address>Renaatus Procon Pvt Ltd. (Renacon), No. 156, Mullamparappu, Erode, Tamil Nadu – 638115</address>
        <p><a href={contactWhatsAppHref} target="_blank" rel="noreferrer">Chat on WhatsApp</a></p>
        </div>
      </section>
      <section data-reveal><h2>Write to Renaatus.</h2><EnquiryForm /></section>
    </main>
  )
}
