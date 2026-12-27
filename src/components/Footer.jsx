import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import {
  contactPhoneDisplay,
  contactPhoneHref,
  contactWhatsAppHref,
} from '../data/contact'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__intro">
        <p className="eyebrow">Renaatus Group</p>
        <h2>Built with care.<br />Across generations.</h2>
        <Link className="button button--gold" to="/contact" data-cursor="Enquire">
          Start a conversation <ArrowUpRight />
        </Link>
      </div>
      <div className="footer__grid">
        <div>
          <p className="footer__wordmark">RENAATUS</p>
          <p>Rooted in Tradition, Elevated for Tomorrow.</p>
          <p>India · Maldives · Mauritius</p>
        </div>
        <nav aria-label="Footer navigation">
          <p className="eyebrow">Explore</p>
          <Link to="/about">About Renaatus</Link>
          <Link to="/journey">Our Journey</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/manufacturing">Manufacturing</Link>
          <Link to="/project-status">Project Status</Link>
        </nav>
        <div>
          <p className="eyebrow">Contact</p>
          <a href={contactPhoneHref}>{contactPhoneDisplay}</a>
          <a href="mailto:hello@renaatus.com">hello@renaatus.com</a>
          <a href={contactWhatsAppHref} target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
        <address>
          <p className="eyebrow">Site office</p>
          Renaatus Realty<br />
          #32 Palakaatu Thottam Road<br />
          Vilankurichi, Coimbatore – 641035
        </address>
      </div>
      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} Renaatus Realty</span>
        <span>TN RERA TN/11/BUILDING/0202/2025</span>
      </div>
    </footer>
  )
}
