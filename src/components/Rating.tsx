import React from 'react';

interface RatingProps {
  rating: number;
  maxRating: number;
  onRate: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ rating, maxRating, onRate }) => {
  const stars = Array.from({ length: maxRating }, (_, index) => (
    <span
      key={index}
      className={`cursor-pointer ${index < rating ? 'text-yellow-500' : 'text-gray-300'}`}
      onClick={() => onRate(index + 1)}
      aria-label={`Rate ${index + 1} star${index + 1 > 1 ? 's' : ''}`}
    >
      ★
    </span>
  ));

  return <div>{stars}</div>;
};

export default Rating;