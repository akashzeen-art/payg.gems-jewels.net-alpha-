import { COMPANY_PHONE, COMPANY_PHONE_HREF } from '../data/brand'

export default function CallFab() {
  return (
    <div className="wa-dock">
      <a className="wa-fab" href={COMPANY_PHONE_HREF} aria-label={`Call us on ${COMPANY_PHONE}`}>
        <i className="fa-solid fa-phone" aria-hidden="true" />
        <span>Call Us</span>
      </a>
    </div>
  )
}
