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
  DollarSign
} from 'lucide-react';
import { updateInquiryStatus, updateInquiryQuote, deleteInquiry, saveInquiry } from '../../services/storage';

export default function InquiriesManager({ inquiries, onRefresh }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [occasionFilter, setOccasionFilter] = useState('ALL');
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newForm, setNewForm] = useState({
    name: '',
    phone: '',
    occasion: 'WEDDINGS',
    date: '',
    location: 'Khormaksar · Aden',
    notes: '',
    quote: '$1,200'
  });

  // Filter inquiries
  const filtered = inquiries.filter(item => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.phone.includes(searchTerm) ||
      (item.location && item.location.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === 'ALL' || item.status === statusFilter.toLowerCase();
    const matchesOccasion = occasionFilter === 'ALL' || item.occasion === occasionFilter;
    return matchesSearch && matchesStatus && matchesOccasion;
  });

  function handleStatusChange(id, newStatus) {
    updateInquiryStatus(id, newStatus);
    onRefresh();
    if (selectedInquiry && selectedInquiry.id === id) {
      setSelectedInquiry({ ...selectedInquiry, status: newStatus });
    }
  }

  function handleQuoteChange(id, newQuote) {
    updateInquiryQuote(id, newQuote);
    onRefresh();
    if (selectedInquiry && selectedInquiry.id === id) {
      setSelectedInquiry({ ...selectedInquiry, quote: newQuote });
    }
  }

  function handleDelete(id) {
    if (window.confirm('Are you sure you want to remove this client inquiry?')) {
      deleteInquiry(id);
      setSelectedInquiry(null);
      onRefresh();
    }
  }

  function handleCreateManualInquiry(e) {
    e.preventDefault();
    saveInquiry(newForm);
    setShowAddModal(false);
    setNewForm({
      name: '',
      phone: '',
      occasion: 'WEDDINGS',
      date: '',
      location: 'Khormaksar · Aden',
      notes: '',
      quote: '$1,200'
    });
    onRefresh();
  }

  function generateWhatsAppLink(item) {
    const cleanPhone = item.phone.replace(/[^0-9]/g, '');
    const message = encodeURIComponent(
      `مرحباً ${item.name}!\nنتواصل معك من لورين إيفينت (Loren Event ✨🦋) بخصوص طلب تنسيق (${item.occasion}) في ${item.location}.\nيسعدنا مناقشة التفاصيل وتصميم أجمل التنسيقات لمناسبتك!`
    );
    return `https://wa.me/${cleanPhone}?text=${message}`;
  }

  return (
    <div className="inquiries-manager-root">
      {/* Action Header & Filters */}
      <div className="inquiries-filter-bar">
        <div className="search-box">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search by client name, phone, or location..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-selects-group">
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="admin-select">
            <option value="ALL">All Statuses</option>
            <option value="NEW">New Requests</option>
            <option value="CONTACTED">Contacted</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="COMPLETED">Completed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>

          <select value={occasionFilter} onChange={e => setOccasionFilter(e.target.value)} className="admin-select">
            <option value="ALL">All Occasions</option>
            <option value="WEDDINGS">Weddings (زفاف)</option>
            <option value="ENGAGEMENTS">Engagements (خطوبة)</option>
            <option value="CONTRACTS">Marriage Contracts (عقد قران)</option>
            <option value="CELEBRATIONS">Celebrations (حفلات)</option>
          </select>

          <button className="button button-primary" onClick={() => setShowAddModal(true)}>
            <Plus size={16} />
            <span>Log Client Inquiry</span>
          </button>
        </div>
      </div>

      {/* Inquiries Table / Cards View */}
      <div className="inquiries-table-card">
        {filtered.length === 0 ? (
          <div className="empty-inquiries-state">
            <Inbox size={42} />
            <h4>No inquiries found</h4>
            <p>Try adjusting your search criteria or add a new client inquiry manually.</p>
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
                  <th>Quote / Budget</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(item => (
                  <tr key={item.id} className={item.status === 'new' ? 'row-new-highlight' : ''}>
                    <td>
                      <div className="client-cell">
                        <strong>{item.name}</strong>
                        <span className="client-phone-sub"><Phone size={11} /> {item.phone || 'No phone'}</span>
                      </div>
                    </td>
                    <td>
                      <span className="occasion-tag-pill">{item.occasion}</span>
                    </td>
                    <td>
                      <div className="venue-cell">
                        <span className="venue-date"><Clock size={12} /> {item.date || 'TBD'}</span>
                        <span className="venue-loc"><MapPin size={11} /> {item.location}</span>
                      </div>
                    </td>
                    <td>
                      <select
                        value={item.status}
                        onChange={e => handleStatusChange(item.id, e.target.value)}
                        className={`status-dropdown ${item.status}`}
                      >
                        <option value="new">NEW</option>
                        <option value="contacted">CONTACTED</option>
                        <option value="confirmed">CONFIRMED</option>
                        <option value="completed">COMPLETED</option>
                        <option value="cancelled">CANCELLED</option>
                      </select>
                    </td>
                    <td>
                      <span className="quote-value-text">{item.quote || 'TBD'}</span>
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
                          onClick={() => setSelectedInquiry(item)}
                          title="View Details"
                        >
                          <ArrowUpRight size={15} />
                        </button>
                        <button
                          className="icon-action-btn delete-btn"
                          onClick={() => handleDelete(item.id)}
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
              <button className="modal-close" onClick={() => setSelectedInquiry(null)}><X size={18}/></button>
            </div>

            <div className="inquiry-detail-body">
              <div className="detail-meta-grid">
                <div className="detail-meta-box">
                  <label>Occasion</label>
                  <strong>{selectedInquiry.occasion}</strong>
                </div>
                <div className="detail-meta-box">
                  <label>Target Date</label>
                  <strong>{selectedInquiry.date}</strong>
                </div>
                <div className="detail-meta-box">
                  <label>Location / Venue</label>
                  <strong>{selectedInquiry.location}</strong>
                </div>
                <div className="detail-meta-box">
                  <label>Status</label>
                  <select
                    value={selectedInquiry.status}
                    onChange={e => handleStatusChange(selectedInquiry.id, e.target.value)}
                    className={`status-dropdown ${selectedInquiry.status}`}
                  >
                    <option value="new">NEW</option>
                    <option value="contacted">CONTACTED</option>
                    <option value="confirmed">CONFIRMED</option>
                    <option value="completed">COMPLETED</option>
                    <option value="cancelled">CANCELLED</option>
                  </select>
                </div>
              </div>

              <div className="detail-notes-box">
                <label>Client Vision & Special Requests</label>
                <p>{selectedInquiry.notes || 'No specific requests entered.'}</p>
              </div>

              <div className="detail-quote-box">
                <label>Estimated Quote / Budget</label>
                <div className="quote-input-row">
                  <DollarSign size={16} />
                  <input
                    type="text"
                    value={selectedInquiry.quote || ''}
                    onChange={e => handleQuoteChange(selectedInquiry.id, e.target.value)}
                    placeholder="e.g. $1,400 / YR 1,200,000"
                  />
                </div>
              </div>
            </div>

            <div className="admin-modal-footer">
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
              <button className="button button-outline-danger" onClick={() => handleDelete(selectedInquiry.id)}>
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
                <span className="eyebrow">STUDIO RECEPTION</span>
                <h2>Log Client Inquiry</h2>
              </div>
              <button className="modal-close" onClick={() => setShowAddModal(false)}><X size={18}/></button>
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
                  Occasion Type
                  <select
                    value={newForm.occasion}
                    onChange={e => setNewForm({ ...newForm, occasion: e.target.value })}
                  >
                    <option value="WEDDINGS">Weddings (زفاف)</option>
                    <option value="ENGAGEMENTS">Engagements (خطوبة)</option>
                    <option value="CONTRACTS">Marriage Contracts (عقد قران)</option>
                    <option value="CELEBRATIONS">Celebrations (حفلات)</option>
                  </select>
                </label>
              </div>

              <div className="form-row-2">
                <label>
                  Target Date
                  <input
                    placeholder="e.g. Jan 20, 2027"
                    value={newForm.date}
                    onChange={e => setNewForm({ ...newForm, date: e.target.value })}
                  />
                </label>
                <label>
                  Venue / Location
                  <input
                    placeholder="e.g. Khormaksar, Aden"
                    value={newForm.location}
                    onChange={e => setNewForm({ ...newForm, location: e.target.value })}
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

              <label>
                Estimated Package / Quote
                <input
                  placeholder="e.g. $1,200 or Bespoke Package"
                  value={newForm.quote}
                  onChange={e => setNewForm({ ...newForm, quote: e.target.value })}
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
    </div>
  );
}
