
import React from 'react';
import { Service, ServiceCategory } from './types';

export const SERVICES: Service[] = [
  // Document & Printing
  {
    id: 'form-filling',
    name: 'Online Form Filling',
    category: ServiceCategory.DOCUMENT,
    price: 100,
    unit: 'form',
    description: 'Assistance in filling various online forms accurately.',
    longDescription: 'We help you fill job applications, college admissions, and other official forms without errors.',
    process: ['Consultation', 'Data Entry', 'Review', 'Submission'],
    documents: ['Personal ID', 'Educational Certificates', 'Photo/Signature'],
    timeRequired: '30 - 60 mins',
    icon: '📝',
    // Added missing required isActive property
    isActive: true
  },
  {
    id: 'print-bw',
    name: 'Printouts (B/W)',
    category: ServiceCategory.DOCUMENT,
    price: 5,
    unit: 'page',
    description: 'High-quality black and white laser printing.',
    longDescription: 'Fast and crisp black and white prints for all your documents.',
    process: ['File Sharing', 'Printing'],
    documents: ['Digital File (PDF/Doc)'],
    timeRequired: 'Instantly',
    icon: '📄',
    // Added missing required isActive property
    isActive: true
  },
  {
    id: 'pan-card',
    name: 'PAN Card Apply',
    category: ServiceCategory.GOVERNMENT,
    price: 250,
    unit: 'card',
    description: 'New application or correction for Permanent Account Number.',
    longDescription: 'Complete assistance for NSDL/UTI PAN card applications including physical document handling.',
    process: ['Form Filling', 'Document Verification', 'Fee Payment', 'Acknowledgement'],
    documents: ['Aadhar Card', '2 Photographs', 'Address Proof'],
    timeRequired: '10-15 working days',
    icon: '💳',
    // Added missing required isActive property
    isActive: true
  },
  {
    id: 'railway-booking',
    name: 'Railway Ticket (IRCTC)',
    category: ServiceCategory.TRAVEL,
    price: 60,
    unit: 'ticket',
    description: 'Hassle-free train ticket bookings.',
    longDescription: 'Confirmed and waiting list ticket booking via IRCTC authorized portal.',
    process: ['Search Trains', 'Select Berth', 'Payment', 'Ticket Print'],
    documents: ['ID Proof details'],
    timeRequired: '15 mins',
    icon: '🚂',
    // Added missing required isActive property
    isActive: true
  },
  {
    id: 'passport-apply',
    name: 'Passport Apply/Renewal',
    category: ServiceCategory.GOVERNMENT,
    price: 200,
    unit: 'application',
    description: 'Assistance for new passport or renewal services.',
    longDescription: 'Complete guidance through the Passport Seva Kendra (PSK) online application process.',
    process: ['Online Registration', 'Form Filling', 'Payment', 'Appointment Booking'],
    documents: ['Aadhar Card', 'Educational Certificate', 'Birth Certificate'],
    timeRequired: 'Appointment based',
    icon: '🛂',
    // Added missing required isActive property
    isActive: true
  },
  {
    id: 'resume-design',
    name: 'Resume/CV Designing',
    category: ServiceCategory.DOCUMENT,
    price: 20,
    unit: 'resume',
    description: 'Professional resume typing and formatting.',
    longDescription: 'Modern templates and clean formatting to make your CV stand out.',
    process: ['Information Gathering', 'Drafting', 'Revision', 'Final Print/PDF'],
    documents: ['Previous Academic/Work data'],
    timeRequired: '1 - 2 hours',
    icon: '👔',
    // Added missing required isActive property
    isActive: true
  },
  {
    id: 'aadhar-download',
    name: 'Aadhar Card Download',
    category: ServiceCategory.GOVERNMENT,
    price: 60,
    unit: 'download',
    description: 'Fast and easy Aadhar download and print.',
    longDescription: 'Instant download of E-Aadhar and high quality color print.',
    process: ['OTP Verification', 'Download', 'Print'],
    documents: ['Aadhar Number', 'Linked Mobile Number'],
    timeRequired: '5 mins',
    icon: '🆔',
    // Added missing required isActive property
    isActive: true
  },
  {
    id: 'it-filing',
    name: 'Income Tax Filing',
    category: ServiceCategory.GOVERNMENT,
    price: 500,
    unit: 'filing',
    description: 'Professional ITR filing assistance.',
    longDescription: 'Expert assistance in filing your income tax returns accurately.',
    process: ['Document Review', 'Computation', 'E-filing', 'E-verification'],
    documents: ['Form 16', 'Bank Statement', 'Investment Proofs'],
    timeRequired: '1 - 2 days',
    icon: '💰',
    // Added missing required isActive property
    isActive: true
  }
];
