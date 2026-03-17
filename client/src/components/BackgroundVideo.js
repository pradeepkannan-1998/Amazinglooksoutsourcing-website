import React from 'react';
import './BackgroundVideo.css';
import sampleVideo from '../assets/videos/intro.mp4'; // Adjust path as needed

function BackgroundVideo() {
  return (
    
    <div className="background-container">
      <video className="background-video" autoPlay loop muted playsInline>
        <source src={sampleVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}

export default BackgroundVideo;
