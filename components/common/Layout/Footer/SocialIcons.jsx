import React from 'react'
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react'
import './SocialIcons.css'

const SocialIcons = () => {
  return (
    <div className="social-icons">
      <a href="#" aria-label="Facebook" className="social-icons__link">
        <Facebook size={20} />
      </a>
      <a href="#" aria-label="Twitter" className="social-icons__link">
        <Twitter size={20} />
      </a>
      <a href="#" aria-label="Instagram" className="social-icons__link">
        <Instagram size={20} />
      </a>
      <a href="#" aria-label="YouTube" className="social-icons__link">
        <Youtube size={20} />
      </a>
    </div>
  )
}

export default SocialIcons