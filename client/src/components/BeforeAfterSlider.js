import React, { useRef, useState } from 'react';
import './BeforeAfterSlider.css';

const BeforeAfterSlider = ({ before, after }) => {
  const containerRef = useRef(null);
  const [sliderPos, setSliderPos] = useState(50);

  const handleDrag = (e) => {
    const bounds = containerRef.current.getBoundingClientRect();
    const x = e.clientX - bounds.left;
    const newPos = Math.min(100, Math.max(0, (x / bounds.width) * 100));
    setSliderPos(newPos);
  };

  const handleTouch = (e) => {
    const bounds = containerRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - bounds.left;
    const newPos = Math.min(100, Math.max(0, (x / bounds.width) * 100));
    setSliderPos(newPos);
  };

  return (
    <div
      className="before-after-container"
      ref={containerRef}
      onMouseMove={(e) => e.buttons === 1 && handleDrag(e)}
      onTouchMove={handleTouch}
    >
      <img src={before} className="before-img" alt="Before" />
      <div className="before-after-label after-label">Before</div>
      <div className="after-wrapper" style={{ width: `${sliderPos}%` }}>
        <img src={after} className="after-img" alt="After" />
        <div className="before-after-label before-label">After</div>
      </div>
      <div
        className="slider-handle"
        style={{ left: `${sliderPos}%` }}
        onMouseDown={(e) => e.preventDefault()}
      >
        <div className="slider-line" />
        <div className="slider-circle" />
      </div>
    </div>
  );
};

export default BeforeAfterSlider;
