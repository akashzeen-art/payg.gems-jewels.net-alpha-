import { Link } from 'react-router-dom'
import {
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_NAME,
  COMPANY_PHONE,
  COMPANY_PHONE_HREF,
} from '../data/brand'
import '../App.css'

export default function ContactUs() {
  return (
    <div className="contact-page">
      <div className="rc-page-header">
        <div className="rc-page-header-inner">
          <div className="rc-header-left">
            <nav aria-label="Breadcrumb">
              <ol className="rc-breadcrumb">
                <li><Link to="/">Home</Link></li>
                <li className="active"><span>Contact Us</span></li>
              </ol>
            </nav>
            <h1 className="rc-page-title">Contact Us</h1>
            <p className="rc-page-desc">
              Reach Gems & Jewels for product orders, puja services, and consultation enquiries.
            </p>
          </div>
        </div>
      </div>

      <section className="contact-section">
        <div className="contact-card">
          <h2>Company</h2>
          <p className="contact-company">{COMPANY_NAME}</p>

          <div className="contact-rows">
            <div className="contact-row">
              <span className="contact-icon" aria-hidden="true">📍</span>
              <div>
                <h3>Address</h3>
                <p>{COMPANY_ADDRESS}</p>
              </div>
            </div>

            <div className="contact-row">
              <span className="contact-icon" aria-hidden="true">✉️</span>
              <div>
                <h3>Email</h3>
                <p>
                  <a href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a>
                </p>
              </div>
            </div>

            <div className="contact-row">
              <span className="contact-icon" aria-hidden="true">📞</span>
              <div>
                <h3>Phone</h3>
                <p>
                  <a href={COMPANY_PHONE_HREF}>{COMPANY_PHONE}</a>
                </p>
              </div>
            </div>
          </div>

          <div className="contact-actions">
            <a className="pd-btn pd-btn-call" href={COMPANY_PHONE_HREF}>
              Call Us
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
