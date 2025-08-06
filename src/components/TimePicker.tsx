import React from 'react';
import TimePicker from 'rc-time-picker';
import 'rc-time-picker/assets/index.css';
import PropTypes from 'prop-types';

interface TimePickerProps {
  value: moment.Moment;
  onChange: (value: moment.Moment) => void;
  className?: string;
}

const CustomTimePicker: React.FC<TimePickerProps> = ({ value, onChange, className }) => {
  return (
    <TimePicker
      value={value}
      onChange={onChange}
      className={`time-picker ${className}`}
      aria-label="Time picker"
    />
  );
};

CustomTimePicker.propTypes = {
  value: PropTypes.object.isRequired,
  onChange: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default CustomTimePicker;