import React from 'react';

interface ReviewProps {
  user: string;
  rating: number;
  comment: string;
}

const Review: React.FC<ReviewProps> = ({ user, rating, comment }) => (
  <div className="border p-4 rounded-lg shadow-sm">
    <div className="flex items-center mb-2">
      <span className="font-bold mr-2">{user}</span>
      <span className="text-yellow-500">
        {'★'.repeat(rating)}
        {'☆'.repeat(5 - rating)}
      </span>
    </div>
    <p className="text-gray-700">{comment}</p>
  </div>
);

export default Review;