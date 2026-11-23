import { useState, useEffect } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  Star,
  Quote,
  X,
  AlertCircle
} from 'lucide-react';
import { apiClient } from '../../services/apiClient';

export default function TestimonialsManager({ onRefresh }) {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [notification, setNotification] = useState(null);

  const [formData, setFormData] = useState({
    clientName: '',
    occasion: 'Wedding Celebration · Khormaksar',
    quote: '',
    rating: 5,
    location: 'Aden, Yemen',
    date: 'November 2026',
    approved: true
  });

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

  function openCreateModal() {
    setEditingTestimonial(null);
    setFormData({
      clientName: '',
      occasion: 'Wedding Celebration · Aden',
      quote: '',
      rating: 5,
      location: 'Aden, Yemen',
      date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      approved: true
    });
    setShowModal(true);
  }

  function openEditModal(t) {
    setEditingTestimonial(t);
    setFormData({
      clientName: t.clientName || '',
      occasion: t.occasion || '',
      quote: t.quote || '',
      rating: t.rating || 5,
      location: t.location || 'Aden, Yemen',
      date: t.date || '',
      approved: t.approved !== false
    });
    setShowModal(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (editingTestimonial) {
        await apiClient.saveTestimonial({ ...formData, id: editingTestimonial.id });
        notify('Testimonial updated successfully!');
      } else {
        await apiClient.saveTestimonial(formData);
        notify('Testimonial created successfully!');
      }
      setShowModal(false);
      loadTestimonials();
      if (onRefresh) onRefresh();
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  async function toggleApproval(t) {
    try {
      await apiClient.saveTestimonial({ ...t, approved: !t.approved });
      notify(`Testimonial ${t.approved ? 'unapproved' : 'approved for website display'}!`);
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
      notify('Testimonial deleted.');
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

      <div className="panel-header">
        <div>
          <h3>Client Testimonials & Reviews</h3>
          <p>Manage customer praise and love notes displayed on the public Loren Event storefront</p>
        </div>
        <button className="button button-primary" onClick={openCreateModal}>
          <Plus size={16} />
          <span>Add Testimonial</span>
        </button>
      </div>

      {loading ? (
        <div className="admin-loading-state">
          <span className="spinner" />
          <p>Loading testimonials...</p>
        </div>
      ) : testimonials.length === 0 ? (
        <div className="admin-empty-state">
          <Quote size={36} />
          <h4>No testimonials yet</h4>
          <p>Add client feedback to showcase Loren Event's artistry and reputation.</p>
          <button className="button button-primary" onClick={openCreateModal}>
            <Plus size={15} /> Add Testimonial
          </button>
        </div>
      ) : (
        <div className="testimonials-admin-grid">
          {testimonials.map(t => (
            <div key={t.id} className={`testimonial-admin-card ${!t.approved ? 'pending-approval' : ''}`}>
              <div className="testimonial-card-header">
                <div className="stars-row">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      fill={i < (t.rating || 5) ? '#ff8da1' : 'none'}
                      stroke={i < (t.rating || 5) ? '#ff8da1' : '#6b4b59'}
                    />
                  ))}
                </div>
                <button
                  className={`approval-badge ${t.approved ? 'approved' : 'rejected'}`}
                  onClick={() => toggleApproval(t)}
                  title="Click to toggle website display status"
                >
                  {t.approved ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                  <span>{t.approved ? 'Approved for Site' : 'Pending Review'}</span>
                </button>
              </div>

              <blockquote className="testimonial-quote-text">
                "{t.quote}"
              </blockquote>

              <div className="testimonial-author-meta">
                <strong>{t.clientName}</strong>
                <span className="occasion-text">{t.occasion}</span>
                <span className="date-text">{t.date || t.location}</span>
              </div>

              <div className="service-card-actions">
                <button
                  className="icon-action-btn edit"
                  onClick={() => openEditModal(t)}
                  title="Edit testimonial"
                >
                  <Edit2 size={15} />
                </button>
                <button
                  className="icon-action-btn delete"
                  onClick={() => setDeleteConfirmId(t.id)}
                  title="Delete testimonial"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="modal-backdrop" role="presentation" onMouseDown={e => e.target === e.currentTarget && setShowModal(false)}>
          <div className="booking-modal admin-form-modal" role="dialog">
            <button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button>
            <p className="eyebrow">CLIENT FEEDBACK · آراء العملاء</p>
            <h2>{editingTestimonial ? 'Edit Testimonial' : 'Add Client Review'}</h2>

            <form onSubmit={handleSubmit} className="booking-form admin-modal-form">
              <div className="form-row-2">
                <label>
                  Client Name (اسم العميل)
                  <input
                    required
                    value={formData.clientName}
                    onChange={e => setFormData({ ...formData, clientName: e.target.value })}
                    placeholder="e.g. فاطمة السعدي / Sarah M."
                  />
                </label>
                <label>
                  Occasion & Venue
                  <input
                    required
                    value={formData.occasion}
                    onChange={e => setFormData({ ...formData, occasion: e.target.value })}
                    placeholder="e.g. Wedding Celebration · Khormaksar"
                  />
                </label>
              </div>

              <div className="form-row-2">
                <label>
                  Star Rating (1 - 5)
                  <select
                    value={formData.rating}
                    onChange={e => setFormData({ ...formData, rating: Number(e.target.value) })}
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ 5 Stars (Exceptional)</option>
                    <option value={4}>⭐⭐⭐⭐ 4 Stars (Great)</option>
                    <option value={3}>⭐⭐⭐ 3 Stars</option>
                  </select>
                </label>
                <label>
                  Date / Month
                  <input
                    value={formData.date}
                    onChange={e => setFormData({ ...formData, date: e.target.value })}
                    placeholder="e.g. November 2026"
                  />
                </label>
              </div>

              <label>
                Client Review Quote
                <textarea
                  rows={4}
                  required
                  value={formData.quote}
                  onChange={e => setFormData({ ...formData, quote: e.target.value })}
                  placeholder="What did the client say about the setup, flowers, and coordination?..."
                />
              </label>

              <div className="publish-toggle-row">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.approved}
                    onChange={e => setFormData({ ...formData, approved: e.target.checked })}
                  />
                  <span>Approve for public display on website</span>
                </label>
              </div>

              <button type="submit" className="button button-primary button-full">
                {editingTestimonial ? 'Save Changes' : 'Publish Testimonial'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setDeleteConfirmId(null)}>
          <div className="booking-modal confirm-delete-modal" role="dialog">
            <AlertCircle size={44} className="delete-icon" />
            <h2>Delete Review?</h2>
            <p>This testimonial will be permanently removed from your dashboard and website.</p>
            <div className="confirm-modal-actions">
              <button className="button button-danger" onClick={() => handleDelete(deleteConfirmId)}>
                Yes, Delete Review
              </button>
              <button className="button button-secondary" onClick={() => setDeleteConfirmId(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
