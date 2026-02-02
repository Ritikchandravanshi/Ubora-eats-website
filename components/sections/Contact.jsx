import { Button } from '../ui/Button';
import "./Contact.css";
export const Contact = () => {
  return (
    <section className="section bg-primary-light" id="contact">
      <div className="container contact-container">
        <div className="contact-content">
          <h2 className="contact-title">Ready to Order?</h2>
          <p className="contact-desc">
            Join thousands of happy customers and satisfy your cravings today.
          </p>
          <div className="contact-form">
            <input type="email" placeholder="Enter your email" className="email-input" />
            <Button variant="primary">Subscribe to Newsletter</Button>
          </div>
        </div>
      </div>
      
    </section>
  );
};
