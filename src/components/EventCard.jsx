import { ArrowUpRight, MapPin } from 'lucide-react';

export default function EventCard({ event, onBook }) {
  return (
    <article className="event-card">
      <div className="event-image-wrap">
        <img src={event.image} alt={event.title} className="event-image" />
        <span className="event-category">{event.category}</span>
        <span className="event-date">{event.date}</span>
      </div>
      <div className="event-info">
        <div>
          <h3>{event.title}</h3>
          <p className="event-place"><MapPin size={15}/>{event.place}</p>
        </div>
        <div className="event-bottom">
          <span className="event-price">From {event.price}</span>
          <button className="icon-button" onClick={() => onBook(event)} aria-label={`Book ${event.title}`}><ArrowUpRight size={19}/></button>
        </div>
      </div>
    </article>
  );
}