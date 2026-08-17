// Select an event from "Book Now"
function selectEvent(eventName) {
    document.getElementById("eventSelect").value = eventName;

    // Scroll to booking form
    document.querySelector(".booking-box").scrollIntoView({
        behavior: "smooth"
    });
}


// Submit booking
document.getElementById("bookingForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const eventName = document.getElementById("eventSelect").value;
    const visitorName = document.getElementById("visitorName").value;
    const contact = document.getElementById("contact").value;
    const visitors = document.getElementById("visitors").value;

    if (eventName === "") {
        alert("Please select an event.");
        return;
    }

    if (contact.length !== 10) {
        alert("Please enter a valid 10-digit contact number.");
        return;
    }

    alert(
        "Booking submitted successfully!\n\n" +
        "Visitor: " + visitorName + "\n" +
        "Event: " + eventName + "\n" +
        "Visitors: " + visitors
    );

    addBooking(eventName, visitors);

    document.getElementById("bookingForm").reset();
});


// Add booking to table
function addBooking(eventName, visitors) {

    const table = document.querySelector("#bookingTable tbody");

    const row = table.insertRow();

    const bookingId = table.rows.length;

    let date = "";
    let time = "";

    if (eventName === "Morning Special Pooja") {
        date = "20 Aug 2026";
        time = "9:00 AM - 10:00 AM";
    }

    else if (eventName === "Temple Cultural Festival") {
        date = "25 Aug 2026";
        time = "10:00 AM - 12:00 PM";
    }

    else if (eventName === "Evening Darshan") {
        date = "30 Aug 2026";
        time = "5:00 PM - 7:00 PM";
    }

    row.innerHTML = `
        <td>${bookingId}</td>
        <td>${eventName}</td>
        <td>${date}</td>
        <td>${time}</td>
        <td>${visitors}</td>
        <td>
            <span class="confirmed">CONFIRMED</span>
        </td>
        <td>
            <button class="cancel-btn" onclick="cancelBooking(this)">
                Cancel
            </button>
        </td>
    `;
}


// Cancel booking
function cancelBooking(button) {

    const row = button.parentElement.parentElement;

    const statusCell = row.cells[5];

    statusCell.innerHTML = `
        <span class="cancelled">CANCELLED</span>
    `;

    row.cells[6].innerHTML = "-";

    alert("Booking cancelled successfully.");
}