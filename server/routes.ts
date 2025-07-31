import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { getChatResponse } from "./services/openai";

export async function registerRoutes(app: Express): Promise<Server> {
  // AI Chat endpoint
  app.post('/api/chat', async (req, res) => {
    try {
      const { message } = req.body;
      
      if (!message || typeof message !== 'string') {
        return res.status(400).json({ error: 'Message is required' });
      }

      const response = await getChatResponse(message);
      res.json({ response });
    } catch (error) {
      console.error('Chat API error:', error);
      res.status(500).json({ 
        error: 'Internal server error',
        response: "I'm sorry, I'm experiencing technical difficulties. Please contact our support team at +256 414 691 240 or enquiries@logos.co.ug for assistance."
      });
    }
  });

  // Contact form endpoint
  app.post('/api/contact', async (req, res) => {
    try {
      const { name, email, message, service } = req.body;
      
      // Basic validation
      if (!name || !email || !message) {
        return res.status(400).json({ error: 'Name, email, and message are required' });
      }

      // Here you could integrate with email service, database, etc.
      // For now, just return success
      console.log('Contact form submission:', { name, email, message, service });
      
      res.json({ 
        success: true, 
        message: 'Thank you for your message. We will get back to you soon!' 
      });
    } catch (error) {
      console.error('Contact form error:', error);
      res.status(500).json({ error: 'Failed to send message' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
