import React from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Mail, Phone, MapPin } from 'lucide-react'
import SocialIcons from './SocialIcons'
import FooterLinks from './FooterLinks'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        {/* Main Footer Content */}
        <div className="footer__main">
          {/* Brand Section */}
          <div className="footer__brand">
            <div className="footer__logo">
              <BookOpen size={32} />
              <span>UniBookstore</span>
            </div>
            <p className="footer__description">
              Your one-stop destination for all university textbooks, course materials, 
              and academic resources. Serving students and faculty with quality educational 
              materials since 2024.
            </p>
            <SocialIcons />
          </div>

          {/* Quick Links */}
          <FooterLinks />

          {/* Contact Info */}
          <div className="footer__contact">
            <h3 className="footer__title">Contact Info</h3>
            <div className="footer__contact-item">
              <MapPin size={16} />
              <span>123 University Ave, Campus City</span>
            </div>
            <div className="footer__contact-item">
              <Phone size={16} />
              <span>(555) 123-4567</span>
            </div>
            <div className="footer__contact-item">
              <Mail size={16} />
              <span>support@unibookstore.edu</span>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer__bottom">
          <div className="footer__copyright">
            © 2024 University Bookstore. All rights reserved.
          </div>
          <div className="footer__legal">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/accessibility">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer