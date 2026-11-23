import { useState, useEffect } from 'react';
import {
  Save,
  RotateCcw,
  Sparkles,
  Upload,
  CheckCircle2,
  AlertCircle,
  Image as ImageIcon
} from 'lucide-react';
import { apiClient } from '../../services/apiClient';

export default function HomepageManager({ onRefresh }) {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingHero, setUploadingHero] = useState(false);
  const [uploadingAbout, setUploadingAbout] = useState(false);
  const [notification, setNotification] = useState(null);

  async function loadContent() {
    setLoading(true);
    try {
      const data = await apiClient.getSiteContent();
      setContent(data || {});
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadContent();
  }, []);

  function notify(msg, type = 'success') {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3500);
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await apiClient.updateSiteContent(content);
      notify('Homepage content successfully updated! Public website is live with new copy.');
      if (onRefresh) onRefresh();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  }

  async function handleReset() {
    if (!window.confirm('Restore all homepage copywriting and images to original Loren Event defaults?')) return;
    setSaving(true);
    try {
      const reset = await apiClient.resetSiteContent();
      setContent(reset.content || reset);
      notify('Restored original Loren Event defaults.');
      if (onRefresh) onRefresh();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  }

  async function handleImageUpload(e, field) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (field === 'heroImage') setUploadingHero(true);
    else setUploadingAbout(true);

    try {
      const res = await apiClient.uploadImage(file);
      setContent(prev => ({ ...prev, [field]: res.url }));
      notify('Image uploaded and applied!');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setUploadingHero(false);
      setUploadingAbout(false);
    }
  }

  if (loading) {
    return (
      <div className="admin-loading-state">
        <span className="spinner" />
        <p>Loading homepage content...</p>
      </div>
    );
  }

  return (
    <div className="admin-panel homepage-manager-root">
      {notification && (
        <div className={`admin-toast ${notification.type}`}>
          {notification.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
          <span>{notification.msg}</span>
        </div>
      )}

      <div className="panel-header">
        <div>
          <h3>Homepage Content Management (CMS)</h3>
          <p>Update hero headlines, storytelling descriptions, and imagery without altering layout or code</p>
        </div>
        <div className="panel-header-actions">
          <button type="button" className="button button-secondary" onClick={handleReset} disabled={saving}>
            <RotateCcw size={15} />
            <span>Restore Defaults</span>
          </button>
          <button type="button" className="button button-primary" onClick={handleSave} disabled={saving}>
            <Save size={15} />
            <span>{saving ? 'Saving...' : 'Publish to Website'}</span>
          </button>
        </div>
      </div>

      <form onSubmit={handleSave} className="cms-sections-form">
        {/* HERO SECTION */}
        <div className="cms-section-card">
          <div className="cms-card-header">
            <span className="section-pill">01</span>
            <div>
              <h4>Hero Banner & Introduction</h4>
              <p>Topmost greeting and headline that greets visitors entering Loren Event</p>
            </div>
          </div>

          <div className="cms-form-grid">
            <div className="form-row-2">
              <label>
                Hero Eyebrow Location & Handle
                <input
                  value={content?.heroEyebrow || ''}
                  onChange={e => setContent({ ...content, heroEyebrow: e.target.value })}
                  placeholder="📍 YEMEN · KHORMAKSAR · @SAR.H_KH"
                />
              </label>
              <label>
                Call to Action Button Text
                <input
                  value={content?.heroCtaText || ''}
                  onChange={e => setContent({ ...content, heroCtaText: e.target.value })}
                  placeholder="View showcases"
                />
              </label>
            </div>

            <label>
              Hero Main Title
              <input
                value={content?.heroTitle || ''}
                onChange={e => setContent({ ...content, heroTitle: e.target.value })}
                placeholder="Moments that inspire forever."
              />
            </label>

            <label>
              Hero Description Text
              <textarea
                rows={3}
                value={content?.heroDescription || ''}
                onChange={e => setContent({ ...content, heroDescription: e.target.value })}
                placeholder="Bespoke styling and design for weddings, engagements..."
              />
            </label>

            {/* Hero Image */}
            <div className="image-input-section">
              <label>Hero Featured Canopy Image</label>
              <div className="image-url-upload-row">
                <input
                  type="url"
                  value={content?.heroImage || ''}
                  onChange={e => setContent({ ...content, heroImage: e.target.value })}
                  placeholder="https://images.unsplash.com/photo-..."
                />
                <label className="upload-btn-label">
                  <Upload size={14} />
                  <span>{uploadingHero ? 'Uploading...' : 'Upload Image'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={e => handleImageUpload(e, 'heroImage')}
                    disabled={uploadingHero}
                    style={{ display: 'none' }}
                  />
                </label>
              </div>
              {content?.heroImage && (
                <div className="cms-image-thumb">
                  <img src={content.heroImage} alt="Hero preview" />
                </div>
              )}
            </div>

            <label>
              Hero Footer Tagline (Arabic Occasions)
              <input
                value={content?.heroTagline || ''}
                onChange={e => setContent({ ...content, heroTagline: e.target.value })}
                placeholder="زفاف · خطوبة · عقد قران · حفلات خاصة"
              />
            </label>
          </div>
        </div>

        {/* ABOUT & MANIFESTO SECTION */}
        <div className="cms-section-card">
          <div className="cms-card-header">
            <span className="section-pill">02</span>
            <div>
              <h4>About Sarah & Loren Event Studio</h4>
              <p>Storytelling manifesto highlighting your bespoke touch in Khormaksar, Aden</p>
            </div>
          </div>

          <div className="cms-form-grid">
            <div className="form-row-2">
              <label>
                About Eyebrow
                <input
                  value={content?.aboutEyebrow || ''}
                  onChange={e => setContent({ ...content, aboutEyebrow: e.target.value })}
                  placeholder="ABOUT LOREN EVENT · @SAR.H_KH"
                />
              </label>
              <label>
                Stat Highlight Number
                <input
                  value={content?.aboutNumber || ''}
                  onChange={e => setContent({ ...content, aboutNumber: e.target.value })}
                  placeholder="32+"
                />
              </label>
            </div>

            <label>
              About Main Title
              <input
                value={content?.aboutTitle || ''}
                onChange={e => setContent({ ...content, aboutTitle: e.target.value })}
                placeholder="Crafted with heart. Styled for your cherished moments."
              />
            </label>

            <label>
              About Narrative Description
              <textarea
                rows={4}
                value={content?.aboutDescription || ''}
                onChange={e => setContent({ ...content, aboutDescription: e.target.value })}
                placeholder="Founded by Sarah in Khormaksar, Yemen..."
              />
            </label>

            {/* About Image */}
            <div className="image-input-section">
              <label>About Section Feature Image</label>
              <div className="image-url-upload-row">
                <input
                  type="url"
                  value={content?.aboutImage || ''}
                  onChange={e => setContent({ ...content, aboutImage: e.target.value })}
                  placeholder="https://images.unsplash.com/photo-..."
                />
                <label className="upload-btn-label">
                  <Upload size={14} />
                  <span>{uploadingAbout ? 'Uploading...' : 'Upload Image'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={e => handleImageUpload(e, 'aboutImage')}
                    disabled={uploadingAbout}
                    style={{ display: 'none' }}
                  />
                </label>
              </div>
              {content?.aboutImage && (
                <div className="cms-image-thumb">
                  <img src={content.aboutImage} alt="About preview" />
                </div>
              )}
            </div>

            <label>
              Stat Caption Label
              <input
                value={content?.aboutNumberLabel || ''}
                onChange={e => setContent({ ...content, aboutNumberLabel: e.target.value })}
                placeholder="— BESPOKE SETUPS IN ADEN & KHORMAKSAR"
              />
            </label>
          </div>
        </div>

        {/* CONTACT SECTION */}
        <div className="cms-section-card">
          <div className="cms-card-header">
            <span className="section-pill">03</span>
            <div>
              <h4>Consultation & Contact Banner</h4>
              <p>Invitation prompt encouraging brides and families to inquire</p>
            </div>
          </div>

          <div className="cms-form-grid">
            <label>
              Contact Eyebrow
              <input
                value={content?.contactEyebrow || ''}
                onChange={e => setContent({ ...content, contactEyebrow: e.target.value })}
                placeholder="READY TO CELEBRATE? · تواصل معنا"
              />
            </label>

            <label>
              Contact Banner Heading
              <input
                value={content?.contactTitle || ''}
                onChange={e => setContent({ ...content, contactTitle: e.target.value })}
                placeholder="Let's design your dream event."
              />
            </label>

            <label>
              Contact Invitation Description
              <textarea
                rows={3}
                value={content?.contactDescription || ''}
                onChange={e => setContent({ ...content, contactDescription: e.target.value })}
                placeholder="Planning a wedding, engagement, or special celebration in Yemen?..."
              />
            </label>
          </div>
        </div>

        {/* Bottom Save Action */}
        <div className="cms-footer-bar">
          <button type="submit" className="button button-primary button-large" disabled={saving}>
            <Save size={16} />
            <span>{saving ? 'Publishing Changes...' : 'Publish Homepage Updates'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
