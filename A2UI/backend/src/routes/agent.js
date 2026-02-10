import express from 'express';
import { processBookingRequest, generateConfirmation } from '../services/llmService.js';

const router = express.Router();

// Process user message and generate UI schema
router.post('/process', async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const result = await processBookingRequest(message, history);

    if (result.success) {
      res.json(result.data);
    } else {
      res.status(500).json({ error: result.error, rawResponse: result.rawResponse });
    }
  } catch (error) {
    console.error('Agent process error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Confirm booking - now handles any booking type dynamically
router.post('/confirm', (req, res) => {
  try {
    const { bookingType, data, title, icon } = req.body;

    if (!bookingType || !data) {
      return res.status(400).json({ error: 'bookingType and data are required' });
    }

    const confirmation = generateConfirmation(bookingType, data, title, icon);
    res.json(confirmation);
  } catch (error) {
    console.error('Booking confirmation error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
