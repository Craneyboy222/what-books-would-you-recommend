import React from 'react';
import PropTypes from 'prop-types';

interface MapProps {
  latitude: number;
  longitude: number;
  zoom?: number;
  className?: string;
}

const Map: React.FC<MapProps> = ({ latitude, longitude, zoom = 10, className }) => {
  const mapUrl = `https://www.google.com/maps/embed/v1/view?key=YOUR_API_KEY&center=${latitude},${longitude}&zoom=${zoom}`;

  return (
    <iframe
      className={`responsive ${className}`}
      src={mapUrl}
      allowFullScreen
      aria-label="Map"
    ></iframe>
  );
};

Map.propTypes = {
  latitude: PropTypes.number.isRequired,
  longitude: PropTypes.number.isRequired,
  zoom: PropTypes.number,
  className: PropTypes.string,
};

export default Map;