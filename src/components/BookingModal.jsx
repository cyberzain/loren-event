import { useState } from 'react';
import { X, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { saveInquiry } from '../services/storage';

export default function BookingModal({ event, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', occasion: event?.category || 'WEDDINGS', date: '', notes: '' });
  if (!event) return null;

  function submit(e) {
    e.preventDefault();
    saveInquiry({
      ...form,
      location: event?.place || 'Khormaksar · Aden',
      notes: `${form.notes ? form.notes + ' · ' : ''}Showcase: ${event.title}`
    });
    setSubmitted(true);
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
        <button className="modal-close" onClick={onClose} aria-label="Close"><X/></button>
        {submitted ? (
          <div className="success-state">
            <CheckCircle2 size={48}/>
            <p className="eyebrow">INQUIRY RECEIVED · شكراً لك</p>
            <h2>You're in good hands.</h2>
            <p>Thank you, {form.name}. Sarah & the Loren Event team will contact you to discuss your vision and prepare a bespoke quote.</p>
            <div className="modal-success-actions">
              <a href="https://www.instagram.com/loren_event/" target="_blank" rel="noopener noreferrer" className="button button-primary">
                Follow @loren_event <ArrowUpRight size={16}/>
              </a>
              <button className="text-link" onClick={onClose}>Close window</button>
            </div>
          </div>
        ) : (
          <>
            <p className="eyebrow">BESPOKE EVENT DESIGN · YEMEN</p>
            <h2 id="booking-title">Inquire for <em>{event.title}</em></h2>
            <p className="modal-event-meta">{event.place} · {event.tag || event.category} · {event.price}</p>
            <form onSubmit={submit} className="booking-form">
              <label>Your Name<input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="e.g. Sarah / فاطمة"/></label>
              <div className="form-row-2">
                <label>Phone / WhatsApp<input required value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="+967 ... / Phone"/></label>
                <label>Occasion Type
                  <select value={form.occasion} onChange={e => setForm({...form, occasion: e.target.value})}>
                    <option value="WEDDINGS">Wedding (زفاف)</option>
                    <option value="ENGAGEMENTS">Engagement (خطوبة)</option>
                    <option value="CONTRACTS">Marriage Contract (عقد قران)</option>
                    <option value="CELEBRATIONS">Private Party (حفلات خاصة)</option>
                  </select>
                </label>
              </div>
              <label>Estimated Event Date & Location<input value={form.date} onChange={e => setForm({...form, date: e.target.value})} placeholder="e.g. Next month in Khormaksar, Aden"/></label>
              <label>Special Requests or Vision<textarea rows={3} value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} placeholder="Tell us about your colors, flowers, or specific setup ideas..."/></label>
              <button className="button button-primary button-full" type="submit">Send Design Inquiry <span>↗</span></button>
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