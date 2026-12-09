import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMapMarkerAlt, faPhone, faEnvelope, faGlobe } from '@fortawesome/free-solid-svg-icons'

const NewTabNotice = () => <span className="visually-hidden"> (opens in a new tab)</span>

export default function TempFooter() {
  return (
    <footer className="ffc-footer">
      <div className="ffc-footer-inner container">
        <div className="ffc-footer-brand">
          <h2 className="visually-hidden">Site footer</h2>
          <p className="ffc-footer-name">FAR FLUNG CHANGE</p>
          <p className="ffc-footer-note">practical financial orientation for GROWIN&apos;UP&apos;s sake</p>
        </div>

        <address className="ffc-footer-contact" style={{ fontStyle: 'normal' }}>
          <a className="ffc-footer-item" href="https://www.firstfinancialadvisory.com" target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faGlobe} aria-hidden="true" />
            <span>Powered by firstfinancialadvisory.com</span>
            <NewTabNotice />
          </a>
          <div className="ffc-footer-item">
            <FontAwesomeIcon icon={faMapMarkerAlt} aria-hidden="true" />
            <span><span className="visually-hidden">Address: </span>85 Beach Street, Westerly, RI 02891</span>
          </div>
          <a className="ffc-footer-item" href="tel:+14015960193">
            <FontAwesomeIcon icon={faPhone} aria-hidden="true" />
            <span><span className="visually-hidden">Call </span>401-596-0193</span>
          </a>
          <a className="ffc-footer-item" href="mailto:deliberate@FarFlungChange.com">
            <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" />
            <span><span className="visually-hidden">Email </span>deliberate@FarFlungChange.com</span>
          </a>
        </address>

        <nav className="ffc-footer-social" aria-label="Social media">
          <a className="ffc-footer-social-link" href="https://www.facebook.com/farflungchange/" target="_blank" rel="noopener noreferrer">
            Facebook<NewTabNotice />
          </a>
        </nav>
      </div>

      <div className="ffc-footer-a11y ffc-disclosure-inner container">
        <p className="ffc-disclosure-label">Accessibility</p>
        <p className="ffc-disclosure-copy">
          If you have trouble using this site, please call{' '}
          <a href="tel:+14015960193">401-596-0193</a> or email{' '}
          <a href="mailto:deliberate@FarFlungChange.com">deliberate@FarFlungChange.com</a>{' '}
          and we will gladly help.
        </p>
      </div>
    </footer>
  )
}
