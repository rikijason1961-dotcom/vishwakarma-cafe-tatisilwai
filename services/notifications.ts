
import { GoogleGenAI } from "@google/genai";
import { Booking, User } from "../types";

const NOTIFICATIONS_KEY = 'vk_notifications';

export interface EmailNotification {
  id: string;
  bookingId?: string;
  recipientEmail: string;
  subject: string;
  body: string;
  timestamp: string;
  type: 'Confirmation' | 'StatusUpdate' | 'Alert' | 'PasswordReset';
}

export const getNotificationLog = (): EmailNotification[] => {
  const log = localStorage.getItem(NOTIFICATIONS_KEY);
  return log ? JSON.parse(log) : [];
};

const saveToLog = (notif: EmailNotification) => {
  const log = getNotificationLog();
  log.unshift(notif); // Newest first
  localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(log.slice(0, 50))); // Keep last 50
  
  // Dispatch a custom event for REAL-TIME UI updates
  window.dispatchEvent(new CustomEvent('vk-new-email', { detail: notif }));
};

export const sendPasswordResetEmail = async (user: User, code: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    You are the Vishwakarma Computers security system.
    Generate a professional password reset email for:
    Name: ${user.name}
    Verification Code: ${code}
    
    The email should be urgent but reassuring. 
    Explain that this code will expire in 10 minutes.
    Return the response ONLY as a JSON object with fields "subject" and "body".
    DO NOT use markdown in the body.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [{ parts: [{ text: prompt }] }],
      config: { responseMimeType: 'application/json' }
    });

    const rawText = response.text || '';
    // Clean potential markdown blocks from AI response
    const cleanJson = rawText.replace(/```json|```/g, "").trim();
    const content = JSON.parse(cleanJson || '{"subject": "Security Alert", "body": "Your reset code is ' + code + '"}');

    const notification: EmailNotification = {
      id: Math.random().toString(36).substr(2, 9),
      recipientEmail: user.email,
      subject: content.subject,
      body: content.body,
      timestamp: new Date().toISOString(),
      type: 'PasswordReset'
    };

    saveToLog(notification);
    console.info(`[REAL-TIME SECURITY HUB] OTP for ${user.email}: ${code}`);
    return true;
  } catch (error) {
    console.error("Failed to generate Reset Email:", error);
    // Fallback log in case AI fails
    saveToLog({
      id: 'err-' + Date.now(),
      recipientEmail: user.email,
      subject: "Password Reset Code",
      body: `Your verification code is: ${code}`,
      timestamp: new Date().toISOString(),
      type: 'PasswordReset'
    });
    return true; // Return true as we still generated a fallback
  }
};

export const sendBookingNotification = async (booking: Booking, user: User, type: 'Confirmation' | 'StatusUpdate') => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    You are the automated notification system for Vishwakarma Computers, a cyber cafe.
    Write a professional, concise email for the following scenario:
    
    Type: ${type}
    Customer Name: ${user.name}
    Service: ${booking.serviceName}
    Booking Status: ${booking.status}
    Tone: Helpful, Indian professional.
    
    Return the response as JSON with "subject" and "body".
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [{ parts: [{ text: prompt }] }],
      config: { responseMimeType: 'application/json' }
    });

    const cleanJson = (response.text || '').replace(/```json|```/g, "").trim();
    const content = JSON.parse(cleanJson);

    const notification: EmailNotification = {
      id: Math.random().toString(36).substr(2, 9),
      bookingId: booking.id,
      recipientEmail: user.email,
      subject: content.subject,
      body: content.body,
      timestamp: new Date().toISOString(),
      type
    };

    saveToLog(notification);
    return true;
  } catch (error) {
    console.error("Failed to generate AI notification:", error);
    return false;
  }
};
