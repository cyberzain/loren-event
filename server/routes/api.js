import express from 'express';
import {
  getInquiries,
  getInquiryById,
  addInquiry,
  updateInquiryStatus,
  updateInquiryQuote,
  updateInquiryInternalNotes,
  deleteInquiry,
  getEvents,
  getEventById,
  addEvent,
  updateEvent,
  deleteEvent,
  getServices,
  addService,
  updateService,
  deleteService,
  getTestimonials,
  addTestimonial,
  updateTestimonial,
  deleteTestimonial,
  getSiteContent,
  updateSiteContent,
  resetSiteContent,
  getSettings,
  updateSettings,
  getDashboardStats,
  exportDatabase,
  importDatabase
} from '../db.js';
import { requireAuth } from '../middleware/auth.js';

export const apiRouter = express.Router();

// Health check endpoint
apiRouter.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    version: '2.0.0',
    service: 'Loren Event Backend API',
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString()
  });
});

// ==========================================
// INQUIRIES & BOOKINGS
// ==========================================
apiRouter.get('/inquiries', async (req, res) => {
  try {
    const { status, occasion, search } = req.query;
    const inquiries = await getInquiries({ status, occasion, search });
    res.json(inquiries);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve inquiries', details: err.message });
  }
});

apiRouter.get('/inquiries/:id', async (req, res) => {
  try {
    const inquiry = await getInquiryById(req.params.id);
    if (!inquiry) return res.status(404).json({ error: 'Inquiry not found' });
    res.json(inquiry);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve inquiry' });
  }
});

// Public submission from website / modal
apiRouter.post('/inquiries', async (req, res) => {
  try {
    const { name, email, phone, occasion, date, location, notes, quote } = req.body;
    if (!name && !phone) {
      return res.status(400).json({ error: 'Name or phone is required' });
    }
    const newInquiry = await addInquiry({ name, email, phone, occasion, date, location, notes, quote });
    res.status(201).json({
      success: true,
      id: newInquiry.id,
      message: 'Inquiry registered successfully',
      ...newInquiry
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to register inquiry', details: err.message });
  }
});

apiRouter.patch('/inquiries/:id/status', requireAuth, async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) return res.status(400).json({ error: 'Status is required' });
    const updated = await updateInquiryStatus(req.params.id, status);
    if (!updated) return res.status(404).json({ error: 'Inquiry not found' });
    res.json({ success: true, updatedId: req.params.id, newStatus: status, inquiry: updated });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update status', details: err.message });
  }
});

apiRouter.patch('/inquiries/:id/quote', requireAuth, async (req, res) => {
  try {
    const { quote } = req.body;
    const updated = await updateInquiryQuote(req.params.id, quote);
    if (!updated) return res.status(404).json({ error: 'Inquiry not found' });
    res.json({ success: true, updatedId: req.params.id, quote, inquiry: updated });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update quote', details: err.message });
  }
});

apiRouter.patch('/inquiries/:id/notes', requireAuth, async (req, res) => {
  try {
    const { internalNotes } = req.body;
    const updated = await updateInquiryInternalNotes(req.params.id, internalNotes);
    if (!updated) return res.status(404).json({ error: 'Inquiry not found' });
    res.json({ success: true, updatedId: req.params.id, internalNotes, inquiry: updated });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update internal notes', details: err.message });
  }
});

apiRouter.delete('/inquiries/:id', requireAuth, async (req, res) => {
  try {
    const success = await deleteInquiry(req.params.id);
    if (!success) return res.status(404).json({ error: 'Inquiry not found' });
    res.json({ success: true, id: req.params.id, message: 'Inquiry deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete inquiry', details: err.message });
  }
});

// ==========================================
// SERVICES MANAGEMENT
// ==========================================
apiRouter.get('/services', async (req, res) => {
  try {
    const publishedOnly = req.query.all !== 'true';
    const services = await getServices({ publishedOnly });
    res.json(services);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch services', details: err.message });
  }
});

apiRouter.post('/services', requireAuth, async (req, res) => {
  try {
    const service = await addService(req.body);
    res.status(201).json({ success: true, message: 'Service created', service });
  } catch (err) {
    res.status(500).json({ error: 'Failed to create service', details: err.message });
  }
});

apiRouter.put('/services/:id', requireAuth, async (req, res) => {
  try {
    const updated = await updateService(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Service not found' });
    res.json({ success: true, message: 'Service updated', service: updated });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update service', details: err.message });
  }
});

apiRouter.delete('/services/:id', requireAuth, async (req, res) => {
  try {
    const success = await deleteService(req.params.id);
    if (!success) return res.status(404).json({ error: 'Service not found' });
    res.json({ success: true, message: 'Service deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete service' });
  }
});

// ==========================================
// TESTIMONIALS MANAGEMENT
// ==========================================
apiRouter.get('/testimonials', async (req, res) => {
  try {
    const approvedOnly = req.query.all !== 'true';
    const testimonials = await getTestimonials({ approvedOnly });
    res.json(testimonials);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch testimonials' });
  }
});

apiRouter.post('/testimonials', async (req, res) => {
  try {
    const testimonial = await addTestimonial(req.body);
    res.status(201).json({ success: true, message: 'Testimonial added', testimonial });
  } catch (err) {
    res.status(500).json({ error: 'Failed to add testimonial' });
  }
});

apiRouter.put('/testimonials/:id', requireAuth, async (req, res) => {
  try {
    const updated = await updateTestimonial(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Testimonial not found' });
    res.json({ success: true, message: 'Testimonial updated', testimonial: updated });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update testimonial' });
  }
});

apiRouter.delete('/testimonials/:id', requireAuth, async (req, res) => {
  try {
    const success = await deleteTestimonial(req.params.id);
    if (!success) return res.status(404).json({ error: 'Testimonial not found' });
    res.json({ success: true, message: 'Testimonial deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete testimonial' });
  }
});

// ==========================================
// SHOWCASE & GALLERY EVENTS
// ==========================================
apiRouter.get('/events', async (req, res) => {
  try {
    const events = await getEvents();
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch events', details: err.message });
  }
});

apiRouter.get('/events/:id', async (req, res) => {
  try {
    const event = await getEventById(req.params.id);
    if (!event) return res.status(404).json({ error: 'Showcase event not found' });
    res.json(event);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch event' });
  }
});

apiRouter.post('/events', requireAuth, async (req, res) => {
  try {
    const created = await addEvent(req.body);
    res.status(201).json({ success: true, id: created.id, message: 'Showcase published', ...created });
  } catch (err) {
    res.status(500).json({ error: 'Failed to create showcase event', details: err.message });
  }
});

apiRouter.put('/events/:id', requireAuth, async (req, res) => {
  try {
    const updated = await updateEvent(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Showcase event not found' });
    res.json({ success: true, id: req.params.id, message: 'Showcase updated', ...updated });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update showcase event', details: err.message });
  }
});

apiRouter.delete('/events/:id', requireAuth, async (req, res) => {
  try {
    const success = await deleteEvent(req.params.id);
    if (!success) return res.status(404).json({ error: 'Showcase event not found' });
    res.json({ success: true, id: req.params.id, message: 'Showcase deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete showcase event', details: err.message });
  }
});

// ==========================================
// HOMEPAGE CONTENT MANAGEMENT (CMS)
// ==========================================
apiRouter.get('/content', async (req, res) => {
  try {
    const content = await getSiteContent();
    res.json(content);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch site content' });
  }
});

apiRouter.put('/content', requireAuth, async (req, res) => {
  try {
    const updated = await updateSiteContent(req.body);
    res.json({ success: true, message: 'Homepage content updated successfully', content: updated });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update site content', details: err.message });
  }
});

apiRouter.post('/content/reset', requireAuth, async (req, res) => {
  try {
    const reset = await resetSiteContent();
    res.json({ success: true, message: 'Homepage content restored to original Loren Event defaults', content: reset });
  } catch (err) {
    res.status(500).json({ error: 'Failed to reset content' });
  }
});

// ==========================================
// STUDIO SETTINGS
// ==========================================
apiRouter.get('/settings', async (req, res) => {
  try {
    const settings = await getSettings();
    res.json(settings);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
});

apiRouter.put('/settings', requireAuth, async (req, res) => {
  try {
    const updated = await updateSettings(req.body);
    res.json({ success: true, message: 'Studio settings updated successfully', settings: updated });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update settings', details: err.message });
  }
});

// ==========================================
// DASHBOARD ADVANCED STATS
// ==========================================
apiRouter.get('/admin/stats', requireAuth, async (req, res) => {
  try {
    const stats = await getDashboardStats();
    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: 'Failed to compute dashboard stats', details: err.message });
  }
});

// ==========================================
// DATABASE EXPORT & IMPORT
// ==========================================
apiRouter.get('/export', requireAuth, (req, res) => {
  res.json(exportDatabase());
});

apiRouter.post('/import', requireAuth, (req, res) => {
  try {
    const result = importDatabase(req.body);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: 'Failed to import database', details: err.message });
  }
});
