import { useState, useEffect } from 'react';
import {
  Trash2,
  CheckCircle2,
  XCircle,
  Star,
  Quote,
  X,
  AlertCircle,
  Eye,
  Calendar
} from 'lucide-react';
import { apiClient } from '../../services/apiClient';

export default function TestimonialsManager({ onRefresh }) {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [readingReview, setReadingReview] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [notification, setNotification] = useState(null);

  async function loadTestimonials() {
    setLoading(true);
    try {
      const data = await apiClient.getTestimonials(true);
      setTestimonials(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTestimonials();
  }, []);

  function notify(msg, type = 'success') {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  }

  async function toggleApproval(t) {
    try {
      await apiClient.saveTestimonial({ ...t, approved: !t.approved });
      notify(`Review ${t.approved ? 'hidden from public storefront' : 'visible on public storefront'}.`);
      loadTestimonials();
      if (onRefresh) onRefresh();
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  async function handleDelete(id) {
    try {
      await apiClient.deleteTestimonial(id);
      setDeleteConfirmId(null);
      if (readingReview?.id === id) setReadingReview(null);
      notify('Customer review deleted.');
      loadTestimonials();
      if (onRefresh) onRefresh();
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  return (
    <div className="admin-panel testimonials-manager-root">
      {notification && (
        <div className={`admin-toast ${notification.type}`}>
          {notification.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
          <span>{notification.msg}</span>
        </div>
      )}

      <div className="panel-header services-panel-header">
        <div>
          <h3>Customer Testimonials & Reviews</h3>
          <p>View and moderate authentic reviews submitted by customers on the public storefront</p>
        </div>
        <div className="reviews-count-pill">
          <Star size={14} fill="#E2C496" stroke="#E2C496" />
          <span>{testimonials.length} {testimonials.length === 1 ? 'Review' : 'Reviews'}</span>
        </div>
      </div>

      {loading ? (
        <div className="admin-loading-state">
          <span className="spinner" />
          <p>Loading customer reviews...</p>
        </div>
      ) : testimonials.length === 0 ? (
        <div className="admin-empty-state">
          <Quote size={36} />
          <h4>No customer reviews yet</h4>
          <p>Reviews submitted by customers through the public "Share Your Experience" form will appear here automatically.</p>
        </div>
      ) : (
        <div className="testimonials-admin-grid">
          {testimonials.map(t => (
            <div key={t.id} className={`testimonial-admin-card ${t.approved === false ? 'pending-approval' : ''}`}>
              <div className="testimonial-card-header">
                <div className="stars-row" aria-label={`Rated ${t.rating || 5} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      fill={i < (t.rating || 5) ? '#E2C496' : 'none'}
                      stroke={i < (t.rating || 5) ? '#E2C496' : '#caa0b2'}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className={`approval-badge ${t.approved !== false ? 'approved' : 'rejected'}`}
                  onClick={() => toggleApproval(t)}
                  title="Click to show or hide this review on the public storefront"
                >
                  {t.approved !== false ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                  <span>{t.approved !== false ? 'Public' : 'Hidden'}</span>
                </button>
              </div>

              <blockquote className="testimonial-quote-text">
                "{t.quote}"
              </blockquote>

              <div className="testimonial-author-meta">
                <strong>{t.clientName}</strong>
                <span className="occasion-text">{t.occasion || 'Event Celebration'}</span>
                {(t.date || t.createdAt) && (
                  <span className="date-text">
                    {t.date || new Date(t.createdAt).toLocaleDateString()}
                  </span>
                )}
              </div>

              <div className="service-card-actions">
                <button
                  type="button"
                  className="icon-action-btn"
                  onClick={() => setReadingReview(t)}
                  title="Read complete review"
                >
                  <Eye size={15} />
                  <span className="action-btn-label">Read</span>
                </button>
                <button
                  type="button"
                  className="icon-action-btn delete"
                  onClick={() => setDeleteConfirmId(t.id)}
                  title="Delete review"
                >
                  <Trash2 size={15} />
                  <span className="action-btn-label">Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Read Complete Review Modal */}
      {readingReview && (
        <div className="modal-backdrop" role="presentation" onMouseDown={e => e.target === e.currentTarget && setReadingReview(null)}>
          <div className="booking-modal admin-form-modal review-detail-modal" role="dialog" aria-modal="true">
            <button type="button" className="modal-close" onClick={() => setReadingReview(null)}><X size={18} /></button>
            <p className="eyebrow">CUSTOMER REVIEW · تقييم العميل</p>
            <h2>{readingReview.clientName}</h2>
            <p className="modal-event-meta">
              {readingReview.occasion || 'Celebration'}
              {readingReview.date ? ` · ${readingReview.date}` : ''}
            </p>

            <div className="review-detail-stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  fill={i < (readingReview.rating || 5) ? '#E2C496' : 'none'}
                  stroke={i < (readingReview.rating || 5) ? '#E2C496' : '#caa0b2'}
                />
              ))}
              <span>{readingReview.rating || 5} / 5 Stars</span>
            </div>

            <div className="review-detail-full-body">
              <Quote size={20} className="review-detail-quote-icon" />
              <p>{readingReview.quote}</p>
            </div>

            <div className="review-detail-footer">
              <span className="review-date-meta">
                <Calendar size={13} />
                {readingReview.createdAt
                  ? `Submitted ${new Date(readingReview.createdAt).toLocaleDateString()}`
                  : (readingReview.date || 'Verified Submission')}
              </span>
              <button
                type="button"
                className="button button-danger"
                onClick={() => {
                  const id = readingReview.id;
                  setReadingReview(null);
                  setDeleteConfirmId(id);
                }}
              >
                <Trash2 size={14} /> Delete Review
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setDeleteConfirmId(null)}>
          <div className="booking-modal confirm-delete-modal" role="dialog" aria-modal="true">
            <AlertCircle size={44} className="delete-icon" />
            <h2>Delete Customer Review?</h2>
            <p>This review will be permanently removed from your dashboard and public storefront.</p>
            <div className="confirm-modal-actions">
              <button type="button" className="button button-danger" onClick={() => handleDelete(deleteConfirmId)}>
                Yes, Delete Review
              </button>
              <button type="button" className="button button-secondary" onClick={() => setDeleteConfirmId(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
