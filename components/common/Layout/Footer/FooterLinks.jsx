import React from 'react'
import { Link } from 'react-router-dom'
import './FooterLinks.css'

const FooterLinks = () => {
  return (
    <div className="footer-links">
      <div className="footer-links__section">
        <h4 className="footer-links__title">Khám phá</h4>
        <ul className="footer-links__list">
          <li><Link to="/books" className="footer-links__link">Sách mới</Link></li>
          <li><Link to="/books?category=textbook" className="footer-links__link">Sách giáo trình</Link></li>
          <li><Link to="/books?category=reference" className="footer-links__link">Sách tham khảo</Link></li>
          <li><Link to="/books?category=fiction" className="footer-links__link">Sách văn học</Link></li>
        </ul>
      </div>

      <div className="footer-links__section">
        <h4 className="footer-links__title">Hỗ trợ</h4>
        <ul className="footer-links__list">
          <li><Link to="/faq" className="footer-links__link">Câu hỏi thường gặp</Link></li>
          <li><Link to="/contact" className="footer-links__link">Liên hệ</Link></li>
          <li><Link to="/shipping" className="footer-links__link">Vận chuyển</Link></li>
          <li><Link to="/returns" className="footer-links__link">Đổi trả</Link></li>
        </ul>
      </div>

      <div className="footer-links__section">
        <h4 className="footer-links__title">Tài khoản</h4>
        <ul className="footer-links__list">
          <li><Link to="/profile" className="footer-links__link">Tài khoản của tôi</Link></li>
          <li><Link to="/orders" className="footer-links__link">Lịch sử đơn hàng</Link></li>
          <li><Link to="/wishlist" className="footer-links__link">Danh sách yêu thích</Link></li>
          <li><Link to="/cart" className="footer-links__link">Giỏ hàng</Link></li>
        </ul>
      </div>

      <div className="footer-links__section">
        <h4 className="footer-links__title">Về chúng tôi</h4>
        <ul className="footer-links__list">
          <li><Link to="/about" className="footer-links__link">Giới thiệu</Link></li>
          <li><Link to="/privacy" className="footer-links__link">Chính sách bảo mật</Link></li>
          <li><Link to="/terms" className="footer-links__link">Điều khoản sử dụng</Link></li>
          <li><Link to="/careers" className="footer-links__link">Tuyển dụng</Link></li>
        </ul>
      </div>
    </div>
  )
}

export default FooterLinks