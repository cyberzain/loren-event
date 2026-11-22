import { ArrowUpRight, MapPin } from 'lucide-react';

export default function EventCard({ event, onBook }) {
  return (
    <article className="event-card">
      <div className="event-image-wrap">
        <img src={event.image} alt={event.title} className="event-image" />
        <span className="event-category">{event.tag || event.category}</span>
        <span className="event-date">✨ LOREN</span>
      </div>
      <div className="event-info">
        <div>
          <h3>{event.title}</h3>
          <p className="event-place"><MapPin size={14}/>{event.place}</p>
          <p className="event-desc">{event.description}</p>
        </div>
        <div className="event-bottom">
          <span className="event-price">{event.price}</span>
          <button className="book-card-button" onClick={() => onBook(event)} aria-label={`Inquire about ${event.title}`}>
            <span>Inquire</span>
            <ArrowUpRight size={15}/>
          </button>
        </div>
      </div>
    </article>
  );
}