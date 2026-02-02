import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import "./SocialStrip.css"
export const SocialStrip = () => {
  return (
    <div className="social-strip">
        <div className="container">
            <p className="social-text">Follow us on social media</p>
            <div className="social-icons-row">
                <a href="#" className="social-icon instagram" aria-label="Instagram">
                    <Instagram size={24} />
                </a>
                <a href="#" className="social-icon facebook" aria-label="Facebook">
                    <Facebook size={24} className="filled-icon" />
                </a>
                <a href="#" className="social-icon x-twitter" aria-label="X (Twitter)">
                    {/* Custom X Logo SVG */}
                    <svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20" fill="currentColor">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
                    </svg>
                </a>
                <a href="#" className="social-icon youtube" aria-label="YouTube">
                    <Youtube size={24} />
                </a>
                <a href="#" className="social-icon linkedin" aria-label="LinkedIn">
                    <Linkedin size={24} className="filled-icon" />
                </a>
            </div>
        </div>
    </div>
  );
};
