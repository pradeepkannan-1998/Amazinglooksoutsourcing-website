import React from 'react';
import './Home.css';
import gradientBg from '../assets/gradient-bg.png';
import humanImg from '../assets/human.png';
import arrowImg from '../assets/arrow.png';
// import ellipse from '../assets/ellipse.png';
import homeLeft from '../assets/home-left.png';
import homeRight from '../assets/home-right.png';
import gradientExperience from '../assets/gradient-experience.png';
import gradientStyle from '../assets/gradient-style.png';
import { Link } from 'react-router-dom';
import centerImage from '../assets/center-img.png';
import lapLogo from '../assets/lap.png';
import buildingLogo from '../assets/building.png';
import spiralLogo from '../assets/spiral.png';
import circleLogo from '../assets/circle.png';
import AnimatedText from './AnimatedText';
import BackgroundVideo from '../components/BackgroundVideo';

function Home() {
  return (
<div className="home-container">
      {/* Video Hero Section - Top Only */}
      <div className="video-hero-wrapper">
        <BackgroundVideo />
        <div className="hero-overlay-content">
          {/* Your existing hero content */}
          <div className="intro-text">
            <p>
              <span className="white-text">Hello I am</span>{' '}
              <span className="highlight-text">Revanth</span>
            </p>
            <p className="subtitle-text">a founder of</p>
          </div>






<div className="company-name-container">
  <svg viewBox="0 0 1200 500" className="company-name-svg">
    <defs>
      {/* Gold Texture Pattern */}
      <pattern id="goldTexture" patternUnits="userSpaceOnUse" width="100" height="100">
        <image href="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI0ZGQ0MwMCIvPjxwYXRoIGQ9Ik0wIDBMNTAgNTBNMTAwIDBMNTAgNTBNMTAwIDEwMEw1MCA1ME0wIDEwMEw1MCA1MCIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjEuNSIvPjwvc3ZnPg==" width="100" height="100"/>
      </pattern>
      
      {/* Colored Gradients */}
      <linearGradient id="amazingGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#FFD700" />
        <stop offset="100%" stop-color="#FFD700" />
      </linearGradient>
      <linearGradient id="looksGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#FFD700" />
        <stop offset="100%" stop-color="#29ff4dff" />
      </linearGradient>
      <linearGradient id="outsourcingGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#FFD700" />
        <stop offset="100%" stop-color="#77ff4dff" />
      </linearGradient>
    </defs>

    {/* Amazing - Red/Orange */}
    <text x="50" y="350" className="company-name-part name-amazing">
      <tspan fill="url(#amazingGradient)" stroke="url(#goldTexture)" stroke-width="6">Amazing</tspan>
    </text>
    
    {/* Looks - Blue */}
    <text x="750" y="350" className="company-name-part name-looks">
      <tspan fill="url(#looksGradient)" stroke="url(#goldTexture)" stroke-width="6">Looks</tspan>
    </text>
    
    {/* Outsourcing - Green */}
    <text x="280" y="490" className="company-name-part name-outsourcing">
      <tspan fill="url(#outsourcingGradient)" stroke="url(#goldTexture)" stroke-width="4">Outsourcing</tspan>
    </text>
  </svg>
</div>






        </div>
      </div>
      {/* Main Content Below Video */}
      <main className="home-main-content">
        <img src={gradientBg} alt="Gradient Texture" className="gradient-bg" />
        <img src={humanImg} alt="Illustrated Human" className="hero-human" />
        <img src={arrowImg} alt="Arrow" className="arrow" />
        <AnimatedText />
        <div className="description-paragraph">
          I specialize in enhancing interior and exterior real estate photos by
          adjusting lighting, removing distractions, fixing walls and windows,
          and ensuring your property images stand out to potential buyers. Fast,
          consistent, and professional edits to elevate your listings.
        </div>

        {/* Experience and Style Section */}
        <div className="experience-style-section">
          {/* Work Experience */}
          <div className="work-experience">
            <div className="image-container left-img">
              <div
                className="image-wrapper"
                style={{ backgroundImage: `url(${gradientExperience})` }}
              >
                <img src={homeRight} alt="Work Experience" className="work-img" />
              </div>
              <div className="text-box left-box">
                <h2>Work Experience</h2>
                <p>
                  I have over 5 years of experience editing real estate images — enhancing lighting,
                  fixing walls and windows, and elevating property visuals.
                </p>
              </div>
            </div>
          </div>

          {/* Work Style */}
          <div className="work-style">
            <div className="image-container right-img">
              <div
                className="image-wrapper"
                style={{ backgroundImage: `url(${gradientStyle})` }}
              >
                <img src={homeLeft} alt="Working Style" className="work-img" />
              </div>
              <div className="text-box right-box">
                <h2>Working Style</h2>
                <p>
                  My editing style focuses on a clean, natural aesthetic. I balance light and shadows while
                  removing distractions — always tailored to client needs.
                </p>
              </div>
            </div>
          </div>

          {/* Team Content */}
          <div className="team-section">
            <h2 className="team-heading">What Our Team Does</h2>
            <p className="team-description">
              We craft, enhance, retouch, and elevate every pixel to perfection. 
              Our team brings creativity, precision, and artistry into every image—transforming ordinary into stunningly extraordinary. 
              From subtle corrections to bold transformations, we make your visuals speak louder.
            </p>
          </div>

          {/* Center Image & Info Boxes */}
          <div className="editing-style-section">
            <img src={centerImage} alt="Editing Center" className="center-image" />

            <div className="info-boxes">
              <div className="info-box">
                <div className="info-header">
                  <img src={lapLogo} alt="Advanced Retouching" className="info-logo" />
                  <h3>Advanced Retouching</h3>
                </div>
                <p className="info-description">
                  Unlock stunning transformations with high-end retouching.<br />
                  Clean adjustments and tonal precision guaranteed.
                </p>
              </div>

              <div className="info-box">
                <div className="info-header">
                  <img src={buildingLogo} alt="Perspective Correction" className="info-logo" />
                  <h3>Perspective Correction</h3>
                </div>
                <p className="info-description">
                  Straighten lines and angles with architectural accuracy.<br />
                  Your spaces look balanced and professional.
                </p>
              </div>

              <div className="info-box">
                <div className="info-header">
                  <img src={spiralLogo} alt="Color Balancing" className="info-logo" />
                  <h3>Color Balancing</h3>
                </div>
                <p className="info-description">
                  Bring harmony with vibrant yet natural tones.<br />
                  Achieve aesthetic perfection every time.
                </p>
              </div>

              <div className="info-box">
                <div className="info-header">
                  <img src={circleLogo} alt="Virtual Staging" className="info-logo" />
                  <h3>Virtual Staging</h3>
                </div>
                <p className="info-description">
                  Fill empty spaces with life-like furnishings.<br />
                  Visualize the potential of every corner.
                </p>
              </div>
            </div>
          </div>

          {/* Explore Services Button */}
          <div className="explore-button-wrapper">
            <Link to="/services" className="explore-button">
              <span className="bubble-text">Explore our services</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Home;