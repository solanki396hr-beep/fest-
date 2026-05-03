const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
    title: { type: String, required: true },
    college: { type: String, required: true },
    category: { type: String, required: true, enum: ['tech', 'cultural', 'sports', 'business'] },
    date: { type: String, required: true },
    location: { type: String, required: true },
    price: { type: String, required: true }, // e.g. "Free" or "₹999"
    image: { type: String, required: true },
    promoted: { type: Boolean, default: false },
    trending: { type: Boolean, default: false },
    organizerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Event', EventSchema);
