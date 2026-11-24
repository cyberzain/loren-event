import { useState } from 'react';
import {
  Plus,
  Trash2,
  Edit3,
  MapPin,
  Sparkles,
  X,
  Upload,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { apiClient } from '../../services/apiClient';

export default function PortfolioManager({ showcases, onRefresh }) {
  const [editingItem, setEditingItem] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [notification, setNotification] = useState(null);
  const [filterCategory, setFilterCategory] = useState('ALL');

  const [form, setForm] = useState({
    title: '',
    category: 'WEDDINGS',
    tag: 'زفاف · Bridal Canopy',
    place: 'Khormaksar · Aden',
    price: 'Bespoke Design',
    image: '',
    description: ''
  });

  function notify(msg, type = 'success') {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  }

  const categories = ['ALL', 'WEDDINGS', 'ENGAGEMENTS', 'CONTRACTS', 'CELEBRATIONS'];
  const visibleItems = filterCategory === 'ALL'
    ? showcases
    : showcases.filter(item => (item.category || '').toUpperCase() === filterCategory);

  function openCreateModal() {
    setEditingItem(null);
    setForm({
      title: '',
      category: 'WEDDINGS',
      tag: 'زفاف · Bridal Canopy',
      place: 'Khormaksar · Aden',
      price: 'Bespoke Package',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
      images: ['https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85'],
      description: ''
    });
    setShowModal(true);
  }

  function openEditModal(item) {
    setEditingItem(item);
    setForm({
      id: item.id,
      title: item.title,
      category: item.category,
      tag: item.tag || `${item.category} Setup`,
      place: item.place,
      price: item.price,
      image: item.image,
      images: item.images || (item.image ? [item.image] : []),
      description: item.description
    });
    setShowModal(true);
  }

  async function handleFileUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await apiClient.uploadImage(file);
      setForm(prev => ({ ...prev, image: res.url }));
      notify('Showcase image uploaded!');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setUploading(false);
    }
  }

  async function handleSave(e) {
    e.preventDefault();
    try {
      await apiClient.saveEvent(form);
      setShowModal(false);
      notify(editingItem ? 'Showcase updated successfully!' : 'New showcase published to gallery!');
      onRefresh();
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  async function handleDelete(id) {
    try {
      await apiClient.deleteEvent(id);
      setDeleteConfirmId(null);
      notify('Showcase removed from gallery.');
      onRefresh();
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  return (
    <div className="portfolio-manager-root">
      {notification && (
        <div className={`admin-toast ${notification.type}`}>
          {notification.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
          <span>{notification.msg}</span>
        </div>
      )}

      {/* Header and Filter */}
      <div className="portfolio-header-bar">
        <div>
          <h3>Live Showcases ({showcases.length})</h3>
          <p>These designs appear directly in the public storefront gallery</p>
        </div>
        <button className="button button-primary" onClick={openCreateModal}>
          <Plus size={16} />
          <span>Add New Showcase</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="filter-row" style={{ marginBottom: '20px' }}>
        <div className="filter-tabs">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-tab ${filterCategory === cat ? 'active' : ''}`}
              onClick={() => setFilterCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <span className="event-count">{visibleItems.length} SHOWCASES</span>
      </div>

      {/* Grid of Showcases */}
      <div className="portfolio-admin-grid">
        {visibleItems.map(item => (
          <div key={item.id} className="portfolio-admin-card">
            <div className="portfolio-card-img-wrap">
              <img src={item.image} alt={item.title} />
              <span className="card-badge-cat">{item.tag || item.category}</span>
            </div>
            <div className="portfolio-card-content">
              <h4>{item.title}</h4>
              <p className="card-loc"><MapPin size={12} /> {item.place}</p>
              <p className="card-desc">{item.description}</p>
              <div className="card-actions-bar">
                <span className="card-price-tag">{item.price}</span>
                <div className="card-btn-group">
                  <button
                    className="icon-action-btn view-btn"
                    onClick={() => openEditModal(item)}
                    title="Edit Showcase"
                  >
                    <Edit3 size={14} />
                  </button>
                  <button
                    className="icon-action-btn delete-btn"
                    onClick={() => setDeleteConfirmId(item.id)}
                    title="Delete Showcase"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="admin-modal-header">
              <div>
                <span className="eyebrow">{editingItem ? 'EDIT SHOWCASE' : 'NEW SHOWCASE'}</span>
                <h2>{editingItem ? 'Update Showcase' : 'Add Showcase to Gallery'}</h2>
              </div>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button>
            </div>

            <form onSubmit={handleSave} className="admin-modal-form">
              <label>
                Showcase Title
                <input
                  required
                  placeholder="e.g. Royal Twilight Canopy"
                  value={form.title}
                  onChange={e => setForm({ ...form, title: e.target.value })}
                />
              </label>

              <div className="form-row-2">
                <label>
                  Category
                  <select
                    value={form.category}
                    onChange={e => setForm({ ...form, category: e.target.value })}
                  >
                    <option value="WEDDINGS">Weddings (زفاف)</option>
                    <option value="ENGAGEMENTS">Engagements (خطوبة)</option>
                    <option value="CONTRACTS">Marriage Contracts (عقد قران)</option>
                    <option value="CELEBRATIONS">Celebrations (حفلات)</option>
                  </select>
                </label>
                <label>
                  Arabic / Sub Tag
                  <input
                    placeholder="e.g. زفاف · Bridal Canopy"
                    value={form.tag}
                    onChange={e => setForm({ ...form, tag: e.target.value })}
                  />
                </label>
              </div>

              <div className="form-row-2">
                <label>
                  Location / Venue
                  <input
                    required
                    placeholder="e.g. Khormaksar · Aden"
                    value={form.place}
                    onChange={e => setForm({ ...form, place: e.target.value })}
                  />
                </label>
                <label>
                  Package / Price
                  <input
                    placeholder="e.g. Bespoke Package"
                    value={form.price}
                    onChange={e => setForm({ ...form, price: e.target.value })}
                  />
                </label>
              </div>

              {/* Image Input + Upload */}
              <div className="image-input-section">
                <label>High-Resolution Image URL or Upload</label>
                <div className="image-url-upload-row">
                  <input
                    required
                    placeholder="https://images.unsplash.com/... or upload"
                    value={form.image}
                    onChange={e => setForm({ ...form, image: e.target.value })}
                  />
                  <label className="upload-btn-label">
                    <Upload size={14} />
                    <span>{uploading ? 'Uploading...' : 'Upload'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      disabled={uploading}
                      style={{ display: 'none' }}
                    />
                  </label>
                </div>
              </div>

              {form.image && (
                <div className="image-preview-box">
                  <small>Image Preview:</small>
                  <img src={form.image} alt="Preview" onError={(e) => { e.target.style.display = 'none'; }} />
                </div>
              )}

              <label>
                Description & Styling Highlights
                <textarea
                  rows={3}
                  required
                  placeholder="Describe the flowers, lighting, pedestals, and mood..."
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                />
              </label>

              <div className="admin-modal-footer">
                <button type="button" className="text-link" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="button button-primary">
                  {editingItem ? 'Save Changes' : 'Publish Showcase'}
                </button>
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
            <h2>Remove Showcase?</h2>
            <p>This design setup will be removed from your portfolio gallery.</p>
            <div className="confirm-modal-actions">
              <button className="button button-danger" onClick={() => handleDelete(deleteConfirmId)}>
                Yes, Remove Showcase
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
