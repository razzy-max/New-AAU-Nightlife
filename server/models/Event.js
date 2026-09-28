import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  slug: {
    type: String,
    trim: true,
    lowercase: true,
    unique: true,
    sparse: true,
  },
  description: {
    type: String,
    required: true,
  },
  shortDescription: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  time: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  image: {
    type: String, // Base64 data URL or URL to image
    default: '/events/default-event.jpg',
  },
  capacity: {
    type: Number,
    default: null,
  },
  hasTicketing: {
    type: Boolean,
    default: false,
  },
  // Free events: attendees register (name/email/phone) instead of paying via Paystack
  isFreeRegistration: {
    type: Boolean,
    default: false,
  },
  tickets: [new mongoose.Schema({
    name: String,
    price: Number,
  }, { _id: true })],
  category: {
    type: String,
    enum: ['Social', 'Academic', 'Sports', 'Cultural', 'Other'],
    default: 'Other',
  },
  organizer: {
    type: String,
    default: 'AAU Nightlife',
  },
  contactEmail: {
    type: String,
    required: true,
  },
  featured: {
    type: Boolean,
    default: false,
  },
  published: {
    type: Boolean,
    default: true,
  },
  tags: [{
    type: String,
  }],
  salesMonitorToken: {
    type: String,
    default: null,
    select: false,
  },
  salesMonitorTokenCreatedAt: {
    type: Date,
    default: null,
  },
}, {
  timestamps: true,
});

// Index for search
eventSchema.index({ title: 'text', description: 'text' });

const Event = mongoose.model('Event', eventSchema);

export default Event;