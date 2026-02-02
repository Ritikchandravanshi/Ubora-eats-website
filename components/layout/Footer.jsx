
import "./Footer.css";
export const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Quick Links */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <div className="footer-links">
              <a href="#menu">Cafe menu</a>
              <a href="#locations">Café Finder/ Café Locator</a>
              <a href="#contact">Customer Care</a>
            </div>
          </div>
          
          {/* Cafe Menu */}
          <div className="footer-col">
            <h4>Cafe Menu</h4>
            <div className="footer-links">
              <a href="#menu">Food For Mood</a>
              <a href="#menu">Hot Classic</a>
              <a href="#menu">All-Time Chillers</a>
              <a href="#menu">All-Day Delights</a>
              <a href="#menu">Sweet Tooth X 32</a>
              <a href="#nutrition">Nutritional Info</a>
            </div>
          </div>
          
          {/* Shop */}
          <div className="footer-col">
             <h4>Shop</h4>
             <div className="footer-links">
               <a href="#shop">Coffee Mugs & Cups</a>
               <a href="#shop">Coffee Makers & Wakecup</a>
               <a href="#shop">Coffee Powders</a>
               <a href="#shop">Gifts</a>
             </div>
          </div>
          
          {/* Business */}
          <div className="footer-col">
            <h4>Business</h4>
             <div className="footer-links">
              <a href="#lease">Lease Enquiry</a>
              <a href="#advertise">Advertise With Us</a>
              <a href="#vending">Coffee Vending Machine</a>
              <a href="#catering">Outdoor Catering Service</a>
              <a href="#contact">Contact Us</a>
            </div>
          </div>
          
          {/* About Us */}
          <div className="footer-col">
            <h4>About Us</h4>
            <div className="footer-links">
              <a href="#awards">Awards</a>
              <a href="#business">Business</a>
              <a href="#governance">Governance</a>
              <a href="#story">Bean to Cup</a>
              <a href="#news">News & Events</a>
              <a href="#careers">Careers</a>
              <a href="#contact">Contact Us</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Ubora Eats. All rights reserved.</p>
        </div>
      </div>
      
    </footer>
  );
};
