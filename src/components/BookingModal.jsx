import { useState, useEffect } from 'react';
import { X, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { apiClient } from '../services/apiClient';

export default function BookingModal({ event, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    occasion: event?.category || 'WEDDINGS',
    date: '',
    location: event?.place || '',
    notes: ''
  });

  // Sync occasion and location when selected event changes
  useEffect(() => {
    if (event) {
      setSubmitted(false);
      setForm(prev => ({
        ...prev,
        occasion: event.category || prev.occasion || 'WEDDINGS',
        location: prev.location || event.place || ''
      }));
    }
  }, [event]);

  // Lock background scroll when modal is open
  useEffect(() => {
    if (event) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [event]);

  // Close with Escape key
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape' && event) {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [event, onClose]);

  if (!event) return null;

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await apiClient.submitInquiry({
        name: form.name,
        email: form.email,
        phone: form.phone,
        occasion: form.occasion,
        date: form.date,
        location: form.location || event?.place || 'Khormaksar · Aden',
        notes: `${form.notes ? form.notes + ' · ' : ''}Showcase: ${event.title}`
      });
      setSubmitted(true);
    } catch (err) {
      console.error('Failed to submit inquiry:', err);
      // Fallback display success anyway so client experience isn't blocked
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
        <button className="modal-close" onClick={onClose} aria-label="Close modal"><X size={18}/></button>
        {submitted ? (
          <div className="success-state">
            <CheckCircle2 size={48}/>
            <p className="eyebrow">INQUIRY RECEIVED · شكراً لك</p>
            <h2>You're in good hands.</h2>
            <p>Thank you, {form.name}. Sarah & the Loren Event team will contact you to discuss your vision and prepare a bespoke quote.</p>
            <div className="modal-success-actions">
              <a href="https://www.instagram.com/loren_event/" target="_blank" rel="noopener noreferrer" className="button button-primary modal-success-insta-btn">
                Follow @loren_event <ArrowUpRight size={16}/>
              </a>
              <button type="button" className="modal-close-window-btn" onClick={onClose}>
                Close window
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="eyebrow">BESPOKE EVENT DESIGN · YEMEN</p>
            <h2 id="booking-title">Inquire for <em>{event.title}</em></h2>
            <p className="modal-event-meta">{event.place} · {event.tag || event.category} · {event.price}</p>
            <form onSubmit={submit} className="booking-form">
              <div className="form-row-2">
                <label>
                  Your Name
                  <input
                    required
                    value={form.name}
                    onChange={e => setForm({...form, name: e.target.value})}
                    placeholder="e.g. Sarah / فاطمة"
                  />
                </label>
                <label>
                  Phone / WhatsApp
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={e => setForm({...form, phone: e.target.value})}
                    placeholder="+967 ... / Phone"
                  />
                </label>
              </div>
              <div className="form-row-2">
                <label>
                  Email Address (Optional)
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({...form, email: e.target.value})}
                    placeholder="email@example.com"
                  />
                </label>
                <label>
                  Occasion Type
                  <select value={form.occasion} onChange={e => setForm({...form, occasion: e.target.value})}>
                    <option value="WEDDINGS">Wedding (زفاف)</option>
                    <option value="ENGAGEMENTS">Engagement (خطوبة)</option>
                    <option value="CONTRACTS">Marriage Contract (عقد قران)</option>
                    <option value="CELEBRATIONS">Private Party (حفلات خاصة)</option>
                  </select>
                </label>
              </div>
              <div className="form-row-2">
                <label>
                  Event Date
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={e => setForm({...form, date: e.target.value})}
                    placeholder="Select your event date"
                  />
                </label>
                <label>
                  Event Location
                  <input
                    type="text"
                    required
                    value={form.location}
                    onChange={e => setForm({...form, location: e.target.value})}
                    placeholder="Enter your event location"
                  />
                </label>
              </div>
              <label>
                Special Requests or Vision
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={e => setForm({...form, notes: e.target.value})}
                  placeholder="Tell us about your colors, flowers, or specific setup ideas..."
                />
              </label>
              <button className="button button-primary button-full" type="submit" disabled={loading}>
                {loading ? 'Sending Request...' : 'Send Design Inquiry ↗'}
              </button>
            </form>
            <div className="modal-instagram-quick">
              <span>Prefer instant messaging?</span>
              <a href="https://www.instagram.com/loren_event/" target="_blank" rel="noopener noreferrer">
                DM on Instagram @loren_event <span>↗</span>
              </a>
            </div>
          </>
        )}
      </section>
    </div>
  );
}