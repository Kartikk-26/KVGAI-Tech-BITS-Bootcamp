import Groq from 'groq-sdk';
import { BOOKING_SYSTEM_PROMPT } from '../prompts/bookingPrompt.js';

let groq = null;

function getGroqClient() {
  if (!groq) {
    groq = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });
  }
  return groq;
}

export async function processBookingRequest(userMessage, history = []) {
  try {
    const messages = [
      { role: 'system', content: BOOKING_SYSTEM_PROMPT },
      ...history,
      { role: 'user', content: userMessage }
    ];

    const completion = await getGroqClient().chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages,
      temperature: 0.7,
      max_tokens: 1024,
    });

    const responseText = completion.choices[0]?.message?.content || '';

    // Parse the JSON response
    try {
      const parsed = JSON.parse(responseText);
      return {
        success: true,
        data: parsed
      };
    } catch (parseError) {
      // Try to extract JSON from the response if it contains extra text
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          success: true,
          data: parsed
        };
      }

      console.error('Failed to parse LLM response:', responseText);
      return {
        success: false,
        error: 'Failed to parse agent response',
        rawResponse: responseText
      };
    }
  } catch (error) {
    console.error('LLM Service Error:', error);
    return {
      success: false,
      error: error.message
    };
  }
}

export function generateConfirmation(bookingType, formData, title, icon) {
  const bookingId = 'BK' + Date.now().toString(36).toUpperCase();

  // Dynamically generate summary from form data
  const details = Object.entries(formData)
    .filter(([key, value]) => value !== undefined && value !== '')
    .map(([key, value]) => ({
      label: formatLabel(key),
      value: String(value)
    }));

  return {
    success: true,
    bookingId,
    summary: {
      title: title ? `${title} Confirmed` : `${formatLabel(bookingType)} Booking Confirmed`,
      icon: icon || getDefaultIcon(bookingType),
      bookingType,
      details
    }
  };
}

// Convert camelCase to Title Case
function formatLabel(str) {
  return str
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (s) => s.toUpperCase())
    .trim();
}

// Get default icon based on booking type
function getDefaultIcon(type) {
  const icons = {
    flight: '✈️',
    train: '🚂',
    bus: '🚌',
    cab: '🚕',
    hotel: '🏨',
    restaurant: '🍽️',
    movie: '🎬',
    concert: '🎵',
    doctor: '👨‍⚕️',
    salon: '💇',
    spa: '💆',
    gym: '🏋️',
    parking: '🅿️'
  };
  return icons[type?.toLowerCase()] || '✅';
}
