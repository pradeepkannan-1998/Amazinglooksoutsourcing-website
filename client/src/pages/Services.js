import React from 'react';
import './Services.css';
import BeforeAfterSlider from '../components/BeforeAfterSlider';

const services = [
  {
    title: 'Day to Dusk',
    before: require('../assets/DTD_Before.jpg'),
    after: require('../assets/DTD_After.jpg'),
    description: 'Transform daylight photos into stunning dusk images with a warm, inviting ambiance that captivates buyers.'
  },
  {
    title: 'HDR',
    before: require('../assets/HDR_BeforeIN.jpg'),
    after: require('../assets/HDR_AfterIn.jpg'),
    description: 'Merge multiple exposures to create photos with perfect lighting, shadows, and highlights for realistic detail.'
  },
  {
    title: 'Item Removal',
    before: require('../assets/Removal_Before.jpg'),
    after: require('../assets/Removal_After.jpg'),
    description: 'Remove unwanted objects or clutter from property photos for a clean and professional look.'
  },
  {
    title: 'Single Exposures',
    before: require('../assets/Single_BeforeIn.jpg'),
    after: require('../assets/Single_AfterIn.jpg'),
    description: 'Enhance single exposure shots with balanced colors, contrast, and clarity for a polished finish.'
  },
  {
    title: 'Virtual Staging',
    before: require('../assets/Staging_Before.jpg'),
    after: require('../assets/Staging_After.jpg'),
    description: 'Digitally furnish empty spaces to showcase the potential of a home using stylish virtual furniture.'
  },
  {
    title: 'Twilight',
    before: require('../assets/Twilight_Before.jpg'),
    after: require('../assets/Twilight_After.jpg'),
    description: 'Add dramatic twilight effects to exterior shots for a luxurious, eye-catching presentation.'
  }
];

const Services = () => {
  return (
    
      
      <div className="services-container">
        <h1 className="services-heading">Our Editing Services</h1>
        <div className="services-list">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <h2 className="service-title">{service.title}</h2>
              <BeforeAfterSlider before={service.before} after={service.after} />
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
        <div className="difference-section">
  <h2>Why Our Style Differs from Others?</h2>
  <p>
    At Amazing Looks Outsourcing, we blend artistic creativity with precise attention to detail. 
    Our editing is not just about brightness or saturation — it’s about enhancing emotion, mood, and storytelling. 
    We reduce harsh metallics, restore wall textures, and perfect every window view — all while maintaining a natural feel. 
    Unlike generic edits, we offer a visual journey that captures the essence of each space.
  </p>
</div>

      </div>
      
    
  );
};

export default Services;
