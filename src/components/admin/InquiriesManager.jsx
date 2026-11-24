import { useState } from 'react';
import {
  Search,
  Filter,
  Phone,
  MessageCircle,
  Clock,
  MapPin,
  Trash2,
  Plus,
  CheckCircle2,
  X,
  ArrowUpRight,
  User,
  DollarSign,
  Mail,
  AlertCircle
} from 'lucide-react';
import { apiClient } from '../../services/apiClient';

export default function InquiriesManager({ inquiries, onRefresh }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [occasionFilter, setOccasionFilter] = useState('ALL');
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [notification, setNotification] = useState(null);
  const [internalNotesText, setInternalNotesText] = useState('');

  const [newForm, setNewForm] = useState({
    name: '',
    email: '',
    phone: '',
    occasion: 'WEDDINGS',
    date: '',
    location: 'Khormaksar · Aden',
    notes: '',
    quote: '$1,200',
    internalNotes: ''
  });

  function notify(msg, type = 'success') {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  }

  // Filter inquiries
  const filtered = inquiries.filter(item => {
    const s = searchTerm.toLowerCase();
    const matchesSearch =
      (item.name || '').toLowerCase().includes(s) ||
      (item.phone || '').includes(s) ||
      (item.email || '').toLowerCase().includes(s) ||
      (item.location && item.location.toLowerCase().includes(s));
    const matchesStatus = statusFilter === 'ALL' || (item.status || '').toLowerCase() === statusFilter.toLowerCase();
    const matchesOccasion = occasionFilter === 'ALL' || item.occasion === occasionFilter;
    return matchesSearch && matchesStatus && matchesOccasion;
  });

  async function handleStatusChange(id, newStatus) {
    try {
      await apiClient.updateInquiryStatus(id, newStatus);
      notify(`Status updated to "${newStatus}"`);
      if (selectedInquiry && selectedInquiry.id === id) {
        setSelectedInquiry({ ...selectedInquiry, status: newStatus });
      }
      onRefresh();
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  async function handleQuoteChange(id, newQuote) {
    try {
      await apiClient.updateInquiryQuote(id, newQuote);
      notify(`Quote updated to ${newQuote}`);
      if (selectedInquiry && selectedInquiry.id === id) {
        setSelectedInquiry({ ...selectedInquiry, quote: newQuote });
      }
      onRefresh();
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  async function handleSaveInternalNotes(id) {
    try {
      await apiClient.updateInquiryNotes(id, internalNotesText);
      notify('Internal notes saved.');
      if (selectedInquiry && selectedInquiry.id === id) {
        setSelectedInquiry({ ...selectedInquiry, internalNotes: internalNotesText });
      }
      onRefresh();
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  async function confirmDelete(id) {
    try {
      await apiClient.deleteInquiry(id);
      setDeleteConfirmId(null);
      if (selectedInquiry && selectedInquiry.id === id) {
        setSelectedInquiry(null);
      }
      notify('Enquiry removed successfully.');
      onRefresh();
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  async function handleCreateManualInquiry(e) {
    e.preventDefault();
    try {
      await apiClient.submitInquiry(newForm);
      setShowAddModal(false);
      setNewForm({
        name: '',
        email: '',
        phone: '',
        occasion: 'WEDDINGS',
        date: '',
        location: 'Khormaksar · Aden',
        notes: '',
        quote: '$1,200',
        internalNotes: ''
      });
      notify('New client enquiry added.');
      onRefresh();
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  function generateWhatsAppLink(item) {
    const cleanPhone = (item.phone || '').replace(/[^0-9]/g, '');
    const dateText = item.date ? ` بتاريخ (${item.date})` : '';
    const locText = item.location ? ` في ${item.location}` : '';
    const message = encodeURIComponent(
      `مرحباً ${item.name}!\nنتواصل معك من لورين إيفينت (Loren Event ✨🦋) بخصوص طلب تنسيق (${item.occasion})${dateText}${locText}.\nيسعدنا مناقشة التفاصيل وتصميم أجمل التنسيقات لمناسبتك!`
    );
    return `https://wa.me/${cleanPhone}?text=${message}`;
  }

  return (
    <div className="inquiries-manager-root">
      {notification && (
        <div className={`admin-toast ${notification.type}`}>
          {notification.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
          <span>{notification.msg}</span>
        </div>
      )}

      {/* Action Header & Filters */}
      <div className="inquiries-filter-bar">
        <div className="search-box">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search by client name, phone, email, or venue..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-selects-group">
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="admin-select">
            <option value="ALL">All Statuses</option>
            <option value="NEW">New (جديد)</option>
            <option value="CONTACTED">Contacted (تم التواصل)</option>
            <option value="CONFIRMED">Confirmed (مؤكد)</option>
            <option value="COMPLETED">Completed (منتهي)</option>
            <option value="CANCELLED">Cancelled (ملغي)</option>
          </select>

          <select value={occasionFilter} onChange={e => setOccasionFilter(e.target.value)} className="admin-select">
            <option value="ALL">All Occasions</option>
            <option value="WEDDINGS">Weddings (زفاف)</option>
            <option value="ENGAGEMENTS">Engagements (خطوبة)</option>
            <option value="CONTRACTS">Marriage Contracts (عقد قران)</option>
            <option value="CELEBRATIONS">Celebrations (حفلات خاصة)</option>
          </select>

          <button className="button button-primary" onClick={() => setShowAddModal(true)}>
            <Plus size={16} />
            <span>Add Enquiry</span>
          </button>
        </div>
      </div>

      {/* Inquiries Table Card */}
      <div className="inquiries-table-card">
        {filtered.length === 0 ? (
          <div className="empty-inquiries-state">
            <h4>No enquiries match your search criteria</h4>
            <p>Try clearing your search term or status filter</p>
          </div>
        ) : (
          <div className="inquiries-table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Occasion</th>
                  <th>Target Date & Venue</th>
                  <th>Status</th>
                  <th>Quoted Fee</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(item => (
                  <tr key={item.id} className={item.status === 'new' ? 'row-new-highlight' : ''}>
                    <td>
                      <div className="client-cell">
                        <strong>{item.name}</strong>
                        <div className="client-phone-sub">
                          <Phone size={11} />
                          <span>{item.phone}</span>
                          {item.email && <span>· {item.email}</span>}
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="occasion-tag-pill">{item.occasion}</span>
                    </td>
                    <td>
                      <div className="venue-cell">
                        <div className="venue-date">
                          <Clock size={12} />
                          <span>{item.date || 'TBD'}</span>
                        </div>
                        <div className="venue-loc">
                          <MapPin size={11} />
                          <span>{item.location || 'Aden, Yemen'}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <select
                        value={item.status || 'new'}
                        onChange={e => handleStatusChange(item.id, e.target.value)}
                        className={`status-dropdown ${item.status || 'new'}`}
                      >
                        <option value="new">NEW (جديد)</option>
                        <option value="contacted">CONTACTED (تم التواصل)</option>
                        <option value="confirmed">CONFIRMED (مؤكد)</option>
                        <option value="completed">COMPLETED (منتهي)</option>
                        <option value="cancelled">CANCELLED (ملغي)</option>
                      </select>
                    </td>
                    <td>
                      <span className="quote-value-text">{item.quote || 'Pending'}</span>
                    </td>
                    <td>
                      <div className="table-actions-cell">
                        {item.phone && (
                          <a
                            href={generateWhatsAppLink(item)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="icon-action-btn whatsapp-btn"
                            title="Chat on WhatsApp"
                          >
                            <MessageCircle size={15} />
                          </a>
                        )}
                        <button
                          className="icon-action-btn view-btn"
                          onClick={() => {
                            setSelectedInquiry(item);
                            setInternalNotesText(item.internalNotes || '');
                          }}
                          title="View Details"
                        >
                          <ArrowUpRight size={15} />
                        </button>
                        <button
                          className="icon-action-btn delete-btn"
                          onClick={() => setDeleteConfirmId(item.id)}
                          title="Delete Inquiry"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Inquiry Detail Modal */}
      {selectedInquiry && (
        <div className="modal-backdrop" onClick={() => setSelectedInquiry(null)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="admin-modal-header">
              <div>
                <span className="eyebrow">INQUIRY DETAILS · {selectedInquiry.id}</span>
                <h2>{selectedInquiry.name}</h2>
              </div>
              <button className="modal-close" onClick={() => setSelectedInquiry(null)}><X size={18} /></button>
            </div>

            <div className="inquiry-detail-body">
              <div className="detail-meta-grid">
                <div className="detail-meta-box">
                  <label>Occasion</label>
                  <strong>{selectedInquiry.occasion}</strong>
                </div>
                <div className="detail-meta-box">
                  <label>Target Date</label>
                  <strong>{selectedInquiry.date || 'TBD'}</strong>
                </div>
                <div className="detail-meta-box">
                  <label>Location / Venue</label>
                  <strong>{selectedInquiry.location || 'Aden, Yemen'}</strong>
                </div>
                <div className="detail-meta-box">
                  <label>Status</label>
                  <select
                    value={selectedInquiry.status || 'new'}
                    onChange={e => handleStatusChange(selectedInquiry.id, e.target.value)}
                    className={`status-dropdown ${selectedInquiry.status || 'new'}`}
                  >
                    <option value="new">NEW</option>
                    <option value="contacted">CONTACTED</option>
                    <option value="confirmed">CONFIRMED</option>
                    <option value="completed">COMPLETED</option>
                    <option value="cancelled">CANCELLED</option>
                  </select>
                </div>
              </div>

              {selectedInquiry.email && (
                <div className="detail-notes-box" style={{ marginTop: '12px', padding: '10px 14px' }}>
                  <label>Client Email Address</label>
                  <p style={{ margin: 0, color: '#fff' }}>{selectedInquiry.email}</p>
                </div>
              )}

              <div className="detail-notes-box" style={{ marginTop: '12px' }}>
                <label>Client Vision & Special Requests</label>
                <p>{selectedInquiry.notes || 'No specific requests entered.'}</p>
              </div>

              <div className="detail-quote-box" style={{ marginTop: '12px' }}>
                <label>Estimated Quote / Budget</label>
                <div className="quote-input-row" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <DollarSign size={16} />
                  <input
                    type="text"
                    defaultValue={selectedInquiry.quote || ''}
                    onBlur={e => handleQuoteChange(selectedInquiry.id, e.target.value)}
                    placeholder="e.g. $1,400"
                    style={{ flex: 1, padding: '8px 12px', background: 'rgba(0,0,0,0.4)', border: '1px solid var(--line)', color: '#fff', borderRadius: '4px' }}
                  />
                </div>
              </div>

              {/* Internal Notes */}
              <div className="detail-internal-notes-box" style={{ marginTop: '14px' }}>
                <div className="internal-notes-header" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <label style={{ fontSize: '11px', color: '#ff8da1', fontWeight: 600 }}>🔒 Internal Notes (Sarah & Studio Team)</label>
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => handleSaveInternalNotes(selectedInquiry.id)}
                    style={{ fontSize: '11px' }}
                  >
                    Save Notes <span>↗</span>
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={internalNotesText}
                  onChange={e => setInternalNotesText(e.target.value)}
                  placeholder="Private coordinator notes, venue measurements, down payment log..."
                />
              </div>
            </div>

            <div className="admin-modal-footer" style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              {selectedInquiry.phone && (
                <a
                  href={generateWhatsAppLink(selectedInquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-primary"
                >
                  <MessageCircle size={16} />
                  <span>Open WhatsApp Chat</span>
                </a>
              )}
              <button className="button button-danger" onClick={() => setDeleteConfirmId(selectedInquiry.id)}>
                Delete Inquiry
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Manual Add Inquiry Modal */}
      {showAddModal && (
        <div className="modal-backdrop" onClick={() => setShowAddModal(false)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="admin-modal-header">
              <div>
                <span className="eyebrow">STUDIO RECEPTION · تسجيل طلب يدوي</span>
                <h2>Log Client Inquiry</h2>
              </div>
              <button className="modal-close" onClick={() => setShowAddModal(false)}><X size={18} /></button>
            </div>

            <form onSubmit={handleCreateManualInquiry} className="admin-modal-form">
              <label>
                Client Full Name
                <input
                  required
                  placeholder="e.g. Sarah / Reem Al-Kathiri"
                  value={newForm.name}
                  onChange={e => setNewForm({ ...newForm, name: e.target.value })}
                />
              </label>

              <div className="form-row-2">
                <label>
                  Phone / WhatsApp
                  <input
                    required
                    placeholder="+967 7..."
                    value={newForm.phone}
                    onChange={e => setNewForm({ ...newForm, phone: e.target.value })}
                  />
                </label>
                <label>
                  Email (Optional)
                  <input
                    type="email"
                    placeholder="client@example.com"
                    value={newForm.email}
                    onChange={e => setNewForm({ ...newForm, email: e.target.value })}
                  />
                </label>
              </div>

              <div className="form-row-2">
                <label>
                  Occasion Type
                  <select
                    value={newForm.occasion}
                    onChange={e => setNewForm({ ...newForm, occasion: e.target.value })}
                  >
                    <option value="WEDDINGS">Weddings (زفاف)</option>
                    <option value="ENGAGEMENTS">Engagements (خطوبة)</option>
                    <option value="CONTRACTS">Marriage Contracts (عقد قران)</option>
                    <option value="CELEBRATIONS">Celebrations (حفلات خاصة)</option>
                  </select>
                </label>
                <label>
                  Target Date
                  <input
                    placeholder="e.g. Jan 20, 2027"
                    value={newForm.date}
                    onChange={e => setNewForm({ ...newForm, date: e.target.value })}
                  />
                </label>
              </div>

              <div className="form-row-2">
                <label>
                  Venue / Location
                  <input
                    placeholder="e.g. Khormaksar, Aden"
                    value={newForm.location}
                    onChange={e => setNewForm({ ...newForm, location: e.target.value })}
                  />
                </label>
                <label>
                  Estimated Package / Quote
                  <input
                    placeholder="e.g. $1,200 or Bespoke Package"
                    value={newForm.quote}
                    onChange={e => setNewForm({ ...newForm, quote: e.target.value })}
                  />
                </label>
              </div>

              <label>
                Styling Notes / Special Requests
                <textarea
                  rows={3}
                  placeholder="Floral colors, ring display tables, canopy lighting preferences..."
                  value={newForm.notes}
                  onChange={e => setNewForm({ ...newForm, notes: e.target.value })}
                />
              </label>

              <div className="admin-modal-footer">
                <button type="button" className="text-link" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button type="submit" className="button button-primary">Save Inquiry</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="modal-backdrop" onClick={() => setDeleteConfirmId(null)}>
          <div className="admin-modal confirm-delete-modal" onClick={e => e.stopPropagation()}>
            <AlertCircle size={44} className="delete-icon" />
            <h2>Delete Client Inquiry?</h2>
            <p>This enquiry will be permanently removed from your dashboard database.</p>
            <div className="confirm-modal-actions">
              <button className="button button-danger" onClick={() => confirmDelete(deleteConfirmId)}>
                Yes, Delete Inquiry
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
