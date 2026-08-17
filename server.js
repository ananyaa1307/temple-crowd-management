const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 4000;

// Event data
const events = [
    {
        id: 1,
        name: "Sri Krishna Temple Special Pooja",
        location: "Udupi",
        date: "2026-08-20",
        session: "9:00 AM - 10:00 AM",
        capacity: 50,
        description: "Special morning pooja and darshan."
    },
    {
        id: 2,
        name: "Temple Cultural Festival",
        location: "Kudroli temple-Mangalore",
        date: "2026-08-25",
        session: "10:00 AM - 12:00 PM",
        capacity: 100,
        description: "Traditional cultural and devotional event."
    },
    {
        id: 3,
        name: "Evening Temple Darshan",
        location: "Shiva temple-Bangalore",
        date: "2026-08-30",
        session: "5:00 PM - 7:00 PM",
        capacity: 150,
        description: "Evening darshan session for visitors."
    },
    {
        id: 4,
        name: "Ganapathi Homa",
        location: "Ganesha temple-Udupi",
        date: "2026-08-13",
        session: "8:00 AM -10:00 AM",
        capacity: 60,
        description: "Morning pooja "
    },
    {
        id: 5,
        name: "Temple music festival",
        location: "Ananteshwar Temple-Udupi",
        date: "2026-08-24",
        session: "5:00 PM - 8:00 PM",
        capacity: 120,
        description: "Evening festival."
    },
    {
        id: 6,
        name: "Lakshmi Pooja",
        location: "Mahalakshmi temple-Uchila",
        date: "2026-08-26",
        session: "6:00 PM - 8:00 PM",
        capacity: 80,
        description: "Evening special pooja."
    }
];
let bookings = [];


// Middleware
app.use(cors());
app.use(express.json());

// Test API
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Temple Booking API is running"
    });
});

// Get all events
app.get("/api/events", (req, res) => {
    res.status(200).json(events);
});

app.get("/api/events/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const event = events.find(event => event.id === id);

    if (!event) {
        return res.status(404).json({
            error: "Event not found"
        });
    }

    res.status(200).json(event);
});
app.post("/api/bookings", (req, res) => {
    const {
        visitorName,
        contact,
        numberOfVisitors,
        eventId
    } = req.body;

    // Check required fields
    if (!visitorName || !contact || !numberOfVisitors || !eventId) {
        return res.status(400).json({
            error: "All booking fields are required"
        });
    }

    // Check number of visitors
    if (numberOfVisitors <= 0) {
        return res.status(400).json({
            error: "Number of visitors must be greater than 0"
        });
    }

    // Check whether event exists
    const event = events.find(
        event => event.id === parseInt(eventId)
    );

    if (!event) {
        return res.status(404).json({
            error: "Event not found"
        });
    }

    // Create booking
    const booking = {
        id: bookings.length + 1,
        visitorName: visitorName,
        contact: contact,
        numberOfVisitors: numberOfVisitors,
        eventId: parseInt(eventId),
        status: "CONFIRMED"
    };

    // Store booking
    bookings.push(booking);

    // Send response
    res.status(201).json({
        message: "Booking created successfully",
        booking: booking
    });
});
app.get("/api/bookings", (req, res) => {
    res.status(200).json(bookings);
});

app.get("/api/bookings/:id", (req, res) => {
    const bookingId = parseInt(req.params.id);

    const booking = bookings.find(
        booking => booking.id === bookingId
    );

    if (!booking) {
        return res.status(404).json({
            error: "Booking not found"
        });
    }

    res.status(200).json(booking);
});

app.put("/api/bookings/:id", (req, res) => {
    const bookingId = parseInt(req.params.id);

    const booking = bookings.find(
        booking => booking.id === bookingId
    );

    if (!booking) {
        return res.status(404).json({
            error: "Booking not found"
        });
    }

    const {
        visitorName,
        contact,
        numberOfVisitors,
        eventId
    } = req.body;

    // Validate required fields
    if (!visitorName || !contact || !numberOfVisitors || !eventId) {
        return res.status(400).json({
            error: "All booking fields are required"
        });
    }

    // Validate number of visitors
    if (numberOfVisitors <= 0) {
        return res.status(400).json({
            error: "Number of visitors must be greater than 0"
        });
    }

    // Check whether event exists
    const event = events.find(
        event => event.id === parseInt(eventId)
    );

    if (!event) {
        return res.status(404).json({
            error: "Event not found"
        });
    }

    // Update booking
    booking.visitorName = visitorName;
    booking.contact = contact;
    booking.numberOfVisitors = numberOfVisitors;
    booking.eventId = parseInt(eventId);

    res.status(200).json({
        message: "Booking updated successfully",
        booking: booking
    });
});

app.delete("/api/bookings/:id", (req, res) => {
    const bookingId = parseInt(req.params.id);

    const booking = bookings.find(
        booking => booking.id === bookingId
    );

    if (!booking) {
        return res.status(404).json({
            error: "Booking not found"
        });
    }

    if (booking.status === "CANCELLED") {
        return res.status(400).json({
            error: "Booking is already cancelled"
        });
    }

    booking.status = "CANCELLED";

    res.status(200).json({
        message: "Booking cancelled successfully",
        booking: booking
    });
});



// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});