import { Link } from 'react-router-dom'
import {
  BRAND_LOGO,
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_NAME,
  COMPANY_PHONE,
  COMPANY_PHONE_HREF,
  onBrandLogoFallback,
} from '../data/brand'
import '../App.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img src={BRAND_LOGO} alt="Gems & Jewels" onError={onBrandLogoFallback} />
          <p>
            Authentic Rudraksha, gemstones, yantras, idols and Vedic puja services —
            guided by tradition and care.
          </p>
        </div>

        <div className="footer-grid footer-grid-3">
          <div className="footer-col">
            <h4>Shop</h4>
            <ul>
              <li><Link to="/rudraksha">Rudraksha</Link></li>
              <li><Link to="/p/natural-jyotish-gemstones">Gemstones</Link></li>
              <li><Link to="/yantra">Yantras</Link></li>
              <li><Link to="/idols">Idols</Link></li>
              <li><Link to="/pujas">Pujas</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Guidance</h4>
            <ul>
              <li><Link to="/contact-us">Contact Us</Link></li>
              <li><Link to="/terms-of-sale">Terms of Sale</Link></li>
              <li><Link to="/cart">Cart</Link></li>
              <li><Link to="/account">My Account</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Reach Us</h4>
            <p className="footer-addr">
              {COMPANY_NAME}<br />
              {COMPANY_ADDRESS}<br />
              Email: <a href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a><br />
              Call: <a href={COMPANY_PHONE_HREF}>{COMPANY_PHONE}</a>
            </p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>All Rights Reserved | Copyright © Gems & Jewels</p>
      </div>
    </footer>
  )
}
