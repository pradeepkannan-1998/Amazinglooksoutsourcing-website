import React from 'react';
import './Footer.css';
import { FaMapMarkerAlt, FaPhoneAlt, FaInstagram, FaFacebook, FaEnvelope, FaMailBulk } from 'react-icons/fa';
import award1 from '../assets/award1.png';
import award2 from '../assets/award2.png';
import award3 from '../assets/award3.png';

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer">
      <div className="footer-content">

        {/* Address */}
        <div className="footer-section address">
          <h3>Address</h3>
          <p><FaMapMarkerAlt className="icon" /> 11/38 Mariyamman kovil street, karuppureddiyur Po, Mettur (Tk), salem (D)</p>
          <p><FaPhoneAlt className="icon" /> +91 87546 63887</p>
          <p><FaMailBulk className='icon'/> bossrevanth550@gmail.com</p>
        </div>

        {/* Awards */}
        <div className="footer-section awards">
          <h3>Awards</h3>
          <div className="award-item">
            <img src={award1} alt="Award 1" />
            <span>Best Visual Design 2024</span>
          </div>
          <div className="award-item">
            <img src={award2} alt="Award 2" />
            <span>Top Innovation 2023</span>
          </div>
          <div className="award-item">
            <img src={award3} alt="Award 3" />
            <span>Creative Studio Winner</span>
          </div>
        </div>

        {/* Social Media */}
        <div className="footer-section social">
          <h3>Social Media</h3>
          <div className="social-icons">
            <a href="https://instagram.com" target="_blank" rel="noreferrer"><FaInstagram /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer"><FaFacebook /></a>
            <a href="mailto:amazinglooks@gmail.com"><FaEnvelope /></a>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <div className="footer-bottom">
        <button className="top-btn" onClick={scrollToTop}>Back to Top</button>
        <hr />
        <p>© 2025 Amazing Looks Outsourcing. All rights reserved.</p>
        <p>This webpage is developed by backspace @ 2025</p>
      </div>
    </footer>
  );
};

export default Footer;
