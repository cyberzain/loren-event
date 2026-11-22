import { useState } from 'react';
import {
  Plus,
  Trash2,
  Edit3,
  MapPin,
  Sparkles,
  X,
  ExternalLink,
  Image as ImageIcon
} from 'lucide-react';
import { saveShowcaseEvent, deleteShowcaseEvent } from '../../services/storage';

export default function PortfolioManager({ showcases, onRefresh }) {
  const [editingItem, setEditingItem] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    title: '',
    category: 'WEDDINGS',
    tag: 'زفاف · Bridal Canopy',
    place: 'Khormaksar · Aden',
    price: 'Bespoke Design',
    image: '',
    description: ''
  });

  function openCreateModal() {
    setEditingItem(null);
    setForm({
      title: '',
      category: 'WEDDINGS',
      tag: 'زفاف · Bridal Canopy',
      place: 'Khormaksar · Aden',
      price: 'Bespoke Package',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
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
      description: item.description
    });
    setShowModal(true);
  }

  function handleSave(e) {
    e.preventDefault();
    saveShowcaseEvent(form);
    setShowModal(false);
    onRefresh();
  }

  function handleDelete(id) {
    if (window.confirm('Are you sure you want to remove this showcase from the live website?')) {
      deleteShowcaseEvent(id);
      onRefresh();
    }
  }

  return (
    <div className="portfolio-manager-root">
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

      <div className="portfolio-admin-grid">
        {showcases.map(item => (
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
                  <button className="icon-action-btn view-btn" onClick={() => openEditModal(item)} title="Edit Showcase">
                    <Edit3 size={14} />
                  </button>
                  <button className="icon-action-btn delete-btn" onClick={() => handleDelete(item.id)} title="Delete Showcase">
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
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={18}/></button>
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

              <label>
                High-Resolution Image URL
                <input
                  required
                  placeholder="https://images.unsplash.com/..."
                  value={form.image}
                  onChange={e => setForm({ ...form, image: e.target.value })}
                />
              </label>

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
    </div>
  );
}
