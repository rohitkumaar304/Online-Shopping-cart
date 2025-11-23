import React from 'react';

const About = () => {
  return (
    <div className="container-fluid px-5 py-5" style={{ minHeight: 'calc(100vh - 80px)' }}>
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8">
          <div style={{ fontFamily: 'Arial, sans-serif', textAlign: 'center', padding: '60px 20px' }}>
            <h2 style={{ fontSize: '3.5rem', color: 'black', marginBottom: '20px' }}>About Us</h2>
            <p style={{ fontSize: '1.2rem', color: 'black', lineHeight: '1.6', maxWidth: '800px', margin: '0 auto 20px' }}>
              Welcome to <span style={{ color: 'green', fontWeight: 'bold' }}>MegaMart</span>, your one-stop-shop for all your needs!
            </p>
            <p style={{ fontSize: '1.2rem', color: 'black', lineHeight: '1.6', maxWidth: '800px', margin: '0 auto 20px' }}>
              We provide the best products at the best prices. Shop with us today!
            </p>
            <div className="mt-5">
              <h3 style={{ fontSize: '2rem', marginBottom: '20px' }}>Why Choose MegaMart?</h3>
              <div className="row mt-4">
                <div className="col-md-4 mb-4">
                  <i className="fa-solid fa-truck-fast" style={{ fontSize: '3rem', color: 'green', marginBottom: '15px' }}></i>
                  <h4>Fast Delivery</h4>
                  <p>Quick and reliable delivery to your doorstep</p>
                </div>
                <div className="col-md-4 mb-4">
                  <i className="fa-solid fa-shield-halved" style={{ fontSize: '3rem', color: 'green', marginBottom: '15px' }}></i>
                  <h4>Secure Shopping</h4>
                  <p>Your data and transactions are safe with us</p>
                </div>
                <div className="col-md-4 mb-4">
                  <i className="fa-solid fa-tags" style={{ fontSize: '3rem', color: 'green', marginBottom: '15px' }}></i>
                  <h4>Best Prices</h4>
                  <p>Competitive prices on all products</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
