import React from 'react';

interface GalleryProps {
  images: string[];
}

const Gallery: React.FC<GalleryProps> = ({ images }) => {
  return (
    <div className="grid grid-cols-3 gap-4">
      {images.map((image, index) => (
        <img key={index} src={image} alt="gallery" className="w-full h-auto rounded-lg" />
      ))}
    </div>
  );
};

export default Gallery;