import { useState, useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, Sparkles, MapPin, ArrowUpRight } from 'lucide-react';

export default function EventGalleryModal({ event, onClose, onBook }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);
  const thumbnailsRef = useRef(null);

  // Album collection for this specific event
  const photos = (event?.album && event.album.length > 0)
    ? event.album
    : (event?.images && event.images.length > 0
        ? event.images
        : (event?.coverImage ? [event.coverImage] : (event?.image ? [event.image] : [])));

  // Reset index when opening an event
  useEffect(() => {
    setCurrentIndex(0);
  }, [event?.id]);

  // Prevent background scrolling while popup is open
  useEffect(() => {
    if (event) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [event]);

  // Keyboard navigation: ArrowLeft, ArrowRight, Escape
  useEffect(() => {
    function handleKeyDown(e) {
      if (!event) return;
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        prevPhoto();
      } else if (e.key === 'ArrowRight') {
        nextPhoto();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [event, photos.length]);

  // Scroll active thumbnail into view
  useEffect(() => {
    if (thumbnailsRef.current) {
      const activeThumb = thumbnailsRef.current.children[currentIndex];
      if (activeThumb && typeof activeThumb.scrollIntoView === 'function') {
        activeThumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [currentIndex]);

  if (!event || photos.length === 0) return null;

  function prevPhoto(e) {
    if (e) e.stopPropagation();
    setCurrentIndex(prev => (prev === 0 ? photos.length - 1 : prev - 1));
  }

  function nextPhoto(e) {
    if (e) e.stopPropagation();
    setCurrentIndex(prev => (prev === photos.length - 1 ? 0 : prev + 1));
  }

  // Mobile swipe gestures
  function handleTouchStart(e) {
    touchStartX.current = e.targetTouches[0].clientX;
  }

  function handleTouchMove(e) {
    touchEndX.current = e.targetTouches[0].clientX;
  }

  function handleTouchEnd() {
    if (!touchStartX.current || !touchEndX.current) return;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 45) {
      nextPhoto();
    } else if (diff < -45) {
      prevPhoto();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  }

  return (
    <div
      className="gallery-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo gallery for ${event.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="gallery-modal-content">
        {/* Gallery Header */}
        <div className="gallery-modal-header">
          <div className="gallery-title-wrap">
            <span className="gallery-tag">
              <Sparkles size={13} /> {event.tag || event.category}
            </span>
            <h2 className="gallery-title">{event.title}</h2>
            <p className="gallery-place">
              <MapPin size={13} /> {event.place}
            </p>
          </div>
          <div className="gallery-header-right">
            <span className="gallery-counter">{currentIndex + 1} / {photos.length}</span>
            <button
              type="button"
              className="gallery-close-btn"
              onClick={onClose}
              aria-label="Close gallery"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Main Photo Stage */}
        <div
          className="gallery-stage"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {photos.length > 1 && (
            <button
              type="button"
              className="gallery-nav-btn prev"
              onClick={prevPhoto}
              aria-label="Previous photo"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          <div className="gallery-image-container">
            <img
              key={currentIndex}
              src={photos[currentIndex]}
              alt={`${event.title} - photo ${currentIndex + 1}`}
              className="gallery-active-image"
            />
          </div>

          {photos.length > 1 && (
            <button
              type="button"
              className="gallery-nav-btn next"
              onClick={nextPhoto}
              aria-label="Next photo"
            >
              <ChevronRight size={24} />
            </button>
          )}
        </div>

        {/* Thumbnail Navigation Strip */}
        {photos.length > 1 && (
          <div className="gallery-thumbnails-wrapper">
            <div className="gallery-thumbnails" ref={thumbnailsRef}>
              {photos.map((src, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`gallery-thumb-btn ${idx === currentIndex ? 'active' : ''}`}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`View photo ${idx + 1}`}
                >
                  <img src={src} alt={`Thumbnail ${idx + 1}`} className="gallery-thumb-img" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Bar with Inquire Action */}
        <div className="gallery-modal-footer">
          <div className="gallery-footer-info">
            <span className="gallery-price-tag">{event.price}</span>
            <span className="gallery-desc-snippet">{event.description}</span>
          </div>
          {onBook && (
            <button
              type="button"
              className="button button-primary gallery-inquire-btn"
              onClick={() => {
                onClose();
                onBook(event);
              }}
            >
              <span>Inquire for this Setup</span>
              <ArrowUpRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
