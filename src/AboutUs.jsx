import React from 'react';

function AboutUs() {
  return (
    <div className="about-us-container">
      <h2 className="about-us-title">About Paradise Nursery</h2>
      <p className="about-us-description">
        Welcome to Paradise Nursery, your premier destination for high-quality house plants, garden greenery, and expert botanical care solutions. Our mission is to bridge the gap between human living spaces and the natural world by bringing vibrant, healthy plants directly into your home.
      </p>
      <p className="about-us-content">
        Founded by passionate plant enthusiasts, Paradise Nursery offers a carefully curated collection of air-purifying plants, aromatic herbs, medicinal flora, and low-maintenance succulents. Whether you are a seasoned gardener or embarking on your very first green journey, our dedicated team is here to support you every step of the way.
      </p>
      <div className="about-us-highlights">
        <div className="highlight-card">
          <h3>🌿 Eco-Friendly & Sustainable</h3>
          <p>Organically grown plants with 100% biodegradable packaging and sustainable nursery practices.</p>
        </div>
        <div className="highlight-card">
          <h3>🚚 Safe & Fast Delivery</h3>
          <p>Expertly packaged with care to ensure your plants arrive healthy, fresh, and thriving.</p>
        </div>
        <div className="highlight-card">
          <h3>💚 Expert Plant Care Support</h3>
          <p>Free lifetime consultation and plant care guides for every purchase made at Paradise Nursery.</p>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
