import { Star } from 'lucide-react';
import "./Testimonial.css"

const ReviewCard = ({ name, role, content, rating, image }) => (
  <div className="review-card">
    <div className="review-header">
      <img src={image} alt={name} className="review-avatar" />
      <div>
        <h4 className="reviewer-name">{name}</h4>
        <p className="reviewer-role">{role}</p>
      </div>
    </div>
    <div className="review-stars">
      {[...Array(5)].map((_, i) => (
        <Star 
          key={i} 
          size={16} 
          fill={i < rating ? "currentColor" : "none"} 
          className={i < rating ? "star-filled" : "star-empty"}
        />
      ))}
    </div>
    <p className="review-content">"{content}"</p>
  </div>
);

export const Testimonials = () => {
  const reviews = [
    {
      name: "Sarah Johnson",
      role: "Food Blogger",
      rating: 5,
      content: "The best delivery experience I've ever had. The food arrived hot and the flavors were incredible!",
      image: "https://api.dicebear.com/9.x/avataaars/svg?seed=Sarah"
    },
    {
      name: "Michael Chen",
      role: "Regular Customer",
      rating: 5,
      content: "I order from here at least twice a week. Consistent quality and super fast delivery every time.",
      image: "https://api.dicebear.com/9.x/avataaars/svg?seed=Michael"
    },
    {
      name: "Emily Davis",
      role: "Chef",
      rating: 5,
      content: "As a chef myself, I'm impressed by the attention to detail in their preparation. Highly recommended.",
      image: "https://api.dicebear.com/9.x/avataaars/svg?seed=Emily"
    },
    {
      name: "Rajesh Kumar",
      role: "Tech Professional",
      rating: 5,
      content: "Authentic Ghar ka swad! The North Indian thali is absolute perfection. Five stars for sure.",
      image: "https://api.dicebear.com/9.x/avataaars/svg?seed=Rajesh"
    },
    {
      name: "Ananya Sharma",
      role: "Designer",
      rating: 4,
      content: "Love the packaging and the presentation. It's not just food, it's an experience.",
      image: "https://api.dicebear.com/9.x/avataaars/svg?seed=Ananya"
    }
  ];

  // Duplicate reviews for seamless infinite scroll
  const marqueeReviews = [...reviews, ...reviews];

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">What Our <span className="highlight">Customers Say</span></h2>
          <p className="section-subtitle">Real feedback from our happy foodies</p>
        </div>
      </div>
      
      <div className="marquee-container">
        <div className="marquee-content">
          {marqueeReviews.map((review, index) => (
            <ReviewCard key={index} {...review} />
          ))}
        </div>
      </div>
    </section>
  );
};
