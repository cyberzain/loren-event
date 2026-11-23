import express from 'express';
import {
  getInquiries,
  getInquiryById,
  addInquiry,
  updateInquiryStatus,
  updateInquiryQuote,
  deleteInquiry,
  getEvents,
  getEventById,
  addEvent,
  updateEvent,
  deleteEvent,
  exportDatabase,
  importDatabase
} from '../db.js';

export const apiRouter = express.Router();

// Health check endpoint (for Admin Dashboard BackendHub ping & Railway liveness)
apiRouter.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    version: '1.0.0',
    service: 'Loren Event Backend API',
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString()
  });
});

// --- INQUIRIES ENDPOINTS ---

// GET /api/v1/inquiries
apiRouter.get('/inquiries', (req, res) => {
  try {
    const { status, occasion, search } = req.query;
    const inquiries = getInquiries({ status, occasion, search });
    res.json(inquiries);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve inquiries', details: err.message });
  }
});

// GET /api/v1/inquiries/:id
apiRouter.get('/inquiries/:id', (req, res) => {
  const inquiry = getInquiryById(req.params.id);
  if (!inquiry) {
    return res.status(404).json({ error: 'Inquiry not found' });
  }
  res.json(inquiry);
});

// POST /api/v1/inquiries
apiRouter.post('/inquiries', (req, res) => {
  try {
    const { name, phone, occasion, date, location, notes, quote } = req.body;
    if (!name && !phone) {
      return res.status(400).json({ error: 'Name or phone is required' });
    }
    const newInquiry = addInquiry({ name, phone, occasion, date, location, notes, quote });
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

// PATCH /api/v1/inquiries/:id/status
apiRouter.patch('/inquiries/:id/status', (req, res) => {
  try {
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }
    const updated = updateInquiryStatus(req.params.id, status);
    if (!updated) {
      return res.status(404).json({ error: 'Inquiry not found' });
    }
    res.json({
      success: true,
      updatedId: req.params.id,
      newStatus: status,
      inquiry: updated
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update status', details: err.message });
  }
});

// PATCH /api/v1/inquiries/:id/quote
apiRouter.patch('/inquiries/:id/quote', (req, res) => {
  try {
    const { quote } = req.body;
    const updated = updateInquiryQuote(req.params.id, quote);
    if (!updated) {
      return res.status(404).json({ error: 'Inquiry not found' });
    }
    res.json({
      success: true,
      updatedId: req.params.id,
      quote,
      inquiry: updated
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update quote', details: err.message });
  }
});

// DELETE /api/v1/inquiries/:id
apiRouter.delete('/inquiries/:id', (req, res) => {
  try {
    const success = deleteInquiry(req.params.id);
    if (!success) {
      return res.status(404).json({ error: 'Inquiry not found' });
    }
    res.json({ success: true, id: req.params.id, message: 'Inquiry deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete inquiry', details: err.message });
  }
});

// --- SHOWCASE EVENTS ENDPOINTS ---

// GET /api/v1/events
apiRouter.get('/events', (req, res) => {
  try {
    const events = getEvents();
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch events', details: err.message });
  }
});

// GET /api/v1/events/:id
apiRouter.get('/events/:id', (req, res) => {
  const event = getEventById(req.params.id);
  if (!event) {
    return res.status(404).json({ error: 'Showcase event not found' });
  }
  res.json(event);
});

// POST /api/v1/events
apiRouter.post('/events', (req, res) => {
  try {
    const eventItem = req.body;
    const created = addEvent(eventItem);
    res.status(201).json({
      success: true,
      id: created.id,
      message: 'Showcase published',
      ...created
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to create showcase event', details: err.message });
  }
});

// PUT /api/v1/events/:id
apiRouter.put('/events/:id', (req, res) => {
  try {
    const updated = updateEvent(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Showcase event not found' });
    }
    res.json({
      success: true,
      id: req.params.id,
      message: 'Showcase updated',
      ...updated
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update showcase event', details: err.message });
  }
});

// DELETE /api/v1/events/:id
apiRouter.delete('/events/:id', (req, res) => {
  try {
    const success = deleteEvent(req.params.id);
    if (!success) {
      return res.status(404).json({ error: 'Showcase event not found' });
    }
    res.json({ success: true, id: req.params.id, message: 'Showcase deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete showcase event', details: err.message });
  }
});

// --- DATA SYNC / DATABASE EXPORT & IMPORT ---

// GET /api/v1/export
apiRouter.get('/export', (req, res) => {
  res.json(exportDatabase());
});

// POST /api/v1/import
apiRouter.post('/import', (req, res) => {
  try {
    const result = importDatabase(req.body);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: 'Failed to import database', details: err.message });
  }
});
