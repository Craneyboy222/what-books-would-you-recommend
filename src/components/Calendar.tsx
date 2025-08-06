import React from 'react';
import { Calendar as BigCalendar, momentLocalizer } from 'react-big-calendar';
import PropTypes from 'prop-types';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const localizer = momentLocalizer(moment);

interface CalendarProps {
  events: Array<any>;
  className?: string;
}

const Calendar: React.FC<CalendarProps> = ({ events, className }) => {
  return (
    <div className={`calendar-container ${className}`} aria-label="Calendar widget">
      <BigCalendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 500 }}
      />
    </div>
  );
};

Calendar.propTypes = {
  events: PropTypes.array.isRequired,
  className: PropTypes.string,
};

export default Calendar;