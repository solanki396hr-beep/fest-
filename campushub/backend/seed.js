const mongoose = require('mongoose');
require('dotenv').config();
const Event = require('./models/Event');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/campushub';

const seedEvents = [
    {
        title: "TechNova 2026",
        college: "NIT Surathkal",
        category: "tech",
        date: "May 15-17",
        location: "Surathkal, KA",
        price: "Free",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        promoted: true,
        trending: true
    },
    {
        title: "Oasis '26",
        college: "BITS Pilani",
        category: "cultural",
        date: "Oct 24-28",
        location: "Pilani, RJ",
        price: "₹999",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        promoted: true,
        trending: true
    },
    {
        title: "Spandan 2k26",
        college: "JIPMER",
        category: "cultural",
        date: "Sep 01-05",
        location: "Pondicherry",
        price: "₹500",
        image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        promoted: false,
        trending: false
    },
    {
        title: "Inter-NIT Sports Meet",
        college: "NIT Trichy",
        category: "sports",
        date: "Jan 10-15",
        location: "Trichy, TN",
        price: "Free",
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        promoted: false,
        trending: true
    },
    {
        title: "E-Summit '26",
        college: "IIT Bombay",
        category: "business",
        date: "Feb 05-06",
        location: "Mumbai, MH",
        price: "₹200",
        image: "https://images.unsplash.com/photo-1515169067868-5387ec356754?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        promoted: true,
        trending: true
    },
    {
        title: "HackInOut",
        college: "IIIT Bangalore",
        category: "tech",
        date: "Aug 20-22",
        location: "Bangalore, KA",
        price: "Free",
        image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        promoted: false,
        trending: false
    }
];

mongoose.connect(MONGODB_URI)
    .then(async () => {
        console.log('Connected to MongoDB');
        await Event.deleteMany({});
        await Event.insertMany(seedEvents);
        console.log('Database seeded with events!');
        mongoose.connection.close();
    })
    .catch(err => {
        console.error(err);
        process.exit(1);
    });
