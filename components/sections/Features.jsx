import "./Features.css";
import { Truck, ShieldCheck, Clock, Heart } from 'lucide-react';

const FeatureCard = ({ icon, title, description }) => {
  const Icon = icon;
  return (
    <div className="feature-card">
      <div className="feature-icon">
        <Icon size={32} />
      </div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-desc">{description}</p>
    </div>
  );
};

export const Features = () => {
  const features = [
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Get your food delivered hot and fresh within 30 minutes guaranteed."
    },
    {
      icon: ShieldCheck,
      title: "Quality Food",
      description: "We use only the finest, locally sourced ingredients for our dishes."
    },
    {
      icon: Clock,
      title: "24/7 Service",
      description: "Hungry late at night? We are open round the clock to serve you."
    },
    {
      icon: Heart,
      title: "Made with Love",
      description: "Our chefs pour their passion into every meal they prepare."
    }
  ];

  return (
    <section className="section bg-muted" id="features">
      <div className="container">
        <h2 className="section-title">Why Choose Us</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};
