import { useState } from 'react';
import '/styles/Carousel.css';

export default function ImageCarousel({ images }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images || images.length === 0) return null;

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="carousel-container">
      <button className="carousel-btn prev" onClick={prevSlide} aria-label="Previous image">
        &#10094;
      </button>

      <div className="carousel-track">
        <img
          src={images[currentIndex].src}
          alt={images[currentIndex].alt || `Slide ${currentIndex + 1}`}
          className="carousel-image"
        />
      </div>

      <button className="carousel-btn next" onClick={nextSlide} aria-label="Next image">
        &#10095;
      </button>

      <div className="carousel-dots">
        {images.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
