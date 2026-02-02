import "./Categories.css";
import { useState } from 'react';
import { Button } from '../ui/Button';

export const Categories = () => {
  const [activeCategory, setActiveCategory] = useState(null);

  const handleCardClick = (category) => {
    setActiveCategory(activeCategory === category ? null : category);
  };

  return (
    <section className="categories-section">
      {/* Column 1: Pizza (Pink/Red) */}
      <div 
        className={`category-card category-pizza ${activeCategory === 'pizza' ? 'active' : ''}`}
        onClick={() => handleCardClick('pizza')}
      >
        <div className="category-content">
          <div className="category-image-container">
             {/* Placeholder for Pizza SVG */}
             <img src="https://cdn.pixabay.com/photo/2017/08/06/06/43/pizza-2589575_1280.jpg" alt="Pizza" className="category-img" onError={(e) => e.target.style.display='none'} />
          </div>
          <div className="category-actions">
             <Button className="cat-btn btn-pizza">WHAT'S NEW</Button>
          </div>
        </div>
      </div>

      {/* Column 2: Burger (Yellow) */}
      <div 
        className={`category-card category-burger ${activeCategory === 'burger' ? 'active' : ''}`}
        onClick={() => handleCardClick('burger')}
      >
        <div className="category-content">
          <div className="category-image-container">
             {/* Burger Image from User */}
             <img src="https://cdn.pixabay.com/photo/2024/03/01/11/08/ai-generated-8606255_1280.jpg" alt="Burger" className="category-img" />
          </div>
           <div className="category-actions">
             <Button className="cat-btn btn-burger">FIND A CAFÉ NEAR YOU</Button>
          </div>
        </div>
      </div>

      {/* Column 3: Coffee (Blue) */}
      <div 
        className={`category-card category-coffee ${activeCategory === 'coffee' ? 'active' : ''}`}
        onClick={() => handleCardClick('coffee')}
      >
        <div className="category-content">
           <div className="category-image-container">
             {/* Placeholder for Coffee SVG */}
             <img src="https://cdn.pixabay.com/photo/2014/12/11/02/57/coffee-563800_1280.jpg" alt="Cold Coffee" className="category-img" onError={(e) => e.target.style.display='none'} />
           </div>
           <div className="category-actions">
             <Button className="cat-btn btn-coffee">SHOP NOW</Button>
          </div>
        </div>
      </div>

    </section>
  );
};
