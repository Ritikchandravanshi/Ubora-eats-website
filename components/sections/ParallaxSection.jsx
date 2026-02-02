import "./ParallaxSection.css"
import { Button } from '../ui/Button';

export const ParallaxSection = () => {
  return (
    <section className="parallax-wrapper">
      {/* Fixed Background Layer */}
      <div className="fixed-bg"></div>

      {/* Scrollable Transparent Content Layer */}
      <div className="scroll-content">
        <div className="parallax-header">
            <h2>Ubora Eats</h2>
            <p className="tagline">Fast. Fresh. Friendly.</p>
        </div>

        <div className="container content-grid">
          <div className="info-card card-1">
            <h3>Fast Delivery</h3>
            <p>Hot and fresh food delivered to your doorstep in record time.</p>
          </div>
          
          <div className="info-card card-2">
            <h3>Fresh Ingredients</h3>
            <p>We use only the highest quality, locally sourced ingredients.</p>
          </div>
          
          <div className="info-card card-3">
            <h3>Friendly Service</h3>
            <p>Our team is dedicated to providing you with the best experience.</p>
          </div>
        </div>
        
        <div className="parallax-cta">
           <Button variant="primary" className="cta-btn">Order Now</Button>
        </div>
      </div>
    </section>
  );
};
