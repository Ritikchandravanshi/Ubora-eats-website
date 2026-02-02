import "./Hero.css";
import { Button } from '../ui/Button';
import { CheckCircle2 } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Delicious <br />
            <span className="highlight">Indian Thali</span> & Vibes
          </h1>
          <p className="hero-subtitle">
            The taste your mother would approve. Authentic flavors served fresh.
          </p>
          
          <ul className="hero-list">
            <li><CheckCircle2 className="list-icon" /><span>Dal</span></li>
            <li><CheckCircle2 className="list-icon" /><span>Rice</span></li>
            <li><CheckCircle2 className="list-icon" /><span>Seasonal Veg</span></li>
            <li><CheckCircle2 className="list-icon" /><span>Roti</span></li>
            <li><CheckCircle2 className="list-icon" /><span>Salad</span></li>
            <li><CheckCircle2 className="list-icon" /><span>Pickle</span></li>
          </ul>

          <div className="hero-actions">
            <Button variant="primary" className="cta-btn">Order Now</Button>
            <Button variant="outline" className="cta-btn outline-btn">View Menu</Button>
          </div>
        </div>
        
        <div className="hero-image-wrapper">
          <img 
            src="/Thali.png"
            alt="Delicious Indian Thali" 
            className="hero-img"
          />
        </div>
      </div>
      
      {/* Wave Separator */}
      <div className="custom-shape-divider-bottom">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
        </svg>
      </div>

    </section>
  );
};
