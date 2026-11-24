import { ArrowUpRight, MapPin, Sparkles } from 'lucide-react';

export default function EventCard({ event, onBook, onOpenGallery }) {
  const coverImage = event?.coverImage || event?.image;
  const albumPhotos = event?.album || event?.images || [];
  const photoCount = albumPhotos.length || 1;

  function handleImageClick() {
    if (onOpenGallery) {
      onOpenGallery(event);
    }
  }

  return (
    <article className="event-card">
      <div
        className="event-image-wrap"
        onClick={handleImageClick}
        role="button"
        tabIndex={0}
        aria-label={`Open photo album for ${event.title}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleImageClick();
          }
        }}
      >
        <img src={coverImage} alt={event.title} className="event-image" />
        <span className="event-category">{event.tag || event.category}</span>
        <span className="event-date">✨ LOREN</span>
        <div className="event-gallery-badge">
          <Sparkles size={12} />
          <span>View Album ({photoCount})</span>
        </div>
      </div>
      <div className="event-info">
        <div>
          <h3
            className="event-title-clickable"
            onClick={handleImageClick}
            title={`View ${event.title} gallery`}
          >
            {event.title}
          </h3>
          <p className="event-place"><MapPin size={14}/>{event.place}</p>
          <p className="event-desc">{event.description}</p>
        </div>
        <div className="event-bottom">
          <span className="event-price">{event.price}</span>
          <button
            type="button"
            className="book-card-button"
            onClick={(e) => {
              e.stopPropagation();
              onBook(event);
            }}
            aria-label={`Inquire about ${event.title}`}
          >
            <span>Inquire</span>
            <ArrowUpRight size={15}/>
          </button>
        </div>
      </div>
    </article>
  );
}