import React, { useState } from 'react';

interface CarouselProps {
  images: string[];
}

const Carousel: React.FC<CarouselProps> = ({ images }) => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <div className="relative">
      <button
        className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-black text-white p-2"
        onClick={prevSlide}
        aria-label="Previous Slide"
      >
        {'<'}
      </button>
      <img src={images[current]} alt="carousel" className="w-full" />
      <button
        className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-black text-white p-2"
        onClick={nextSlide}
        aria-label="Next Slide"
      >
        {'>'}
      </button>
    </div>
  );
};

export default Carousel;