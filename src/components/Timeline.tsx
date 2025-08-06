import React from 'react';

interface TimelineEvent {
  date: string;
  title: string;
  description: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

const Timeline: React.FC<TimelineProps> = ({ events }) => {
  return (
    <div className="timeline">
      {events.map((event, idx) => (
        <div key={idx} className="timeline-item">
          <div className="timeline-marker"></div>
          <div className="timeline-content">
            <p className="timeline-date">{event.date}</p>
            <h4 className="timeline-title">{event.title}</h4>
            <p>{event.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Timeline;
