import React from 'react';

const About = () => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', textAlign: 'center', padding: '60px 20px' }}>
      <h2 style={{ fontSize: '3.5rem', color: 'black', marginBottom: '20px' }}>About Us</h2>
      <p style={{ fontSize: '1.2rem', color: 'black', lineHeight: '1.6', maxWidth: '800px', margin: '0 auto 20px' }}>
        Welcome to <span style={{ color: 'green', fontWeight: 'bold' }}>MegaMart</span>, your one-stop-shop for all your needs!
      </p>
      <p style={{ fontSize: '1.2rem', color: 'black', lineHeight: '1.6', maxWidth: '800px', margin: '0 auto' }}>
        We provide the best products at the best prices. Shop with us today!
      </p>
    </div>
  );
};

export default About;
