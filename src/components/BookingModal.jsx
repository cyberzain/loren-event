import { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

export default function BookingModal({ event, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', tickets: '1' });
  if (!event) return null;

  function submit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
        <button className="modal-close" onClick={onClose} aria-label="Close"><X/></button>
        {submitted ? (
          <div className="success-state">
            <CheckCircle2 size={48}/>
            <p className="eyebrow">REQUEST RECEIVED</p>
            <h2>You're on the list.</h2>
            <p>Thanks, {form.name}. This is a demo booking request; connect the backend to confirm tickets and send email updates.</p>
            <button className="button button-primary" onClick={onClose}>Done</button>
          </div>
        ) : (
          <>
            <p className="eyebrow">SAVE YOUR SPOT</p>
            <h2 id="booking-title">Book <em>{event.title}</em></h2>
            <p className="modal-event-meta">{event.date} · {event.place} · From {event.price}</p>
            <form onSubmit={submit} className="booking-form">
              <label>Your name<input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Full name"/></label>
              <label>Email address<input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="you@example.com"/></label>
              <label>Tickets<select value={form.tickets} onChange={e => setForm({...form, tickets: e.target.value})}><option value="1">1 ticket</option><option value="2">2 tickets</option><option value="3">3 tickets</option><option value="4">4 tickets</option></select></label>
              <button className="button button-primary button-full" type="submit">Send booking request <span>↗</span></button>
            </form>
          </>
        )}
      </section>
    </div>
  );
}