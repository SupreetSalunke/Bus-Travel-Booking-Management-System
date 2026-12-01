
const API_URL = "/api/v1/bus-bookings";

// Get HTML elements
const bookingForm = document.getElementById("bookingForm");
const bookingTableBody = document.getElementById("bookingTableBody");
const formMessage = document.getElementById("formMessage");
const reportMessage = document.getElementById("reportMessage");

const searchByIDButton = document.getElementById("searchByIDButton");
const clearSearchButton = document.getElementById("clearSearchButton");
const showAllButton = document.getElementById("showAllButton");

// Set minimum travel date to today
document.getElementById("travelDate").min =
    new Date().toLocaleDateString("en-CA");

document.getElementById("reportDate").min =
    new Date().toLocaleDateString("en-CA");

// Attach button event listeners
searchByIDButton.addEventListener("click", searchByID);
clearSearchButton.addEventListener("click", clearSearch);
showAllButton.addEventListener("click", loadBookings);


// Display messages
function showMessage(element, message, type) {
    element.textContent = message;
    element.className = "mt-3 alert alert-" + type;
}


// Handle booking form submission
bookingForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const bookingID = document.getElementById("bookingID").value;

    const bookingData = {
        passengerName: document.getElementById("passengerName").value.trim(),
        busNumber: document.getElementById("busNumber").value.trim(),
        source: document.getElementById("source").value.trim(),
        destination: document.getElementById("destination").value.trim(),
        travelDate: document.getElementById("travelDate").value,
        seatNumber: Number(document.getElementById("seatNumber").value),
        ticketFare: Number(document.getElementById("ticketFare").value)
    };

    try {

        let response;

        if (bookingID) {

            response = await fetch(`${API_URL}/${bookingID}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(bookingData)
            });

        } else {

            response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(bookingData)
            });

        }

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || "Booking operation failed");
        }

        const result = await response.json();

        if (bookingID) {

            showMessage(
                formMessage,
                "Booking updated successfully!",
                "success"
            );

        } else {

            showMessage(
                formMessage,
                "Booking created successfully! Booking ID: " + result.bookingID,
                "success"
            );

        }

        bookingForm.reset();
        document.getElementById("bookingID").value = "";

        document.querySelector("#bookingForm button[type='submit']").textContent =
            "Save Booking";

        loadBookings();

    } catch (error) {

        showMessage(formMessage, error.message, "danger");

    }

});


// Load all bookings
async function loadBookings() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load bookings");
        }

        const bookings = await response.json();

        displayBookings(bookings);

    } catch (error) {

        bookingTableBody.replaceChildren();
        showMessage(formMessage, error.message, "danger");

    }

}


// Display bookings in table
function displayBookings(bookings) {

    bookingTableBody.replaceChildren();

    if (bookings.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 9;
        cell.textContent = "No bookings found.";
        cell.className = "text-center";

        row.appendChild(cell);
        bookingTableBody.appendChild(row);

        return;
    }

    bookings.forEach(booking => {

        const row = document.createElement("tr");

        const values = [
            booking.bookingID,
            booking.passengerName,
            booking.busNumber,
            booking.source,
            booking.destination,
            booking.travelDate,
            booking.seatNumber,
            booking.ticketFare
        ];

        values.forEach(value => {

            const cell = document.createElement("td");
            cell.textContent = value ?? "";

            row.appendChild(cell);

        });

        // Actions cell
        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "btn btn-warning btn-sm me-2";

        editButton.addEventListener("click", () => {
            editBooking(booking);
        });

        const cancelButton = document.createElement("button");
        cancelButton.textContent = "Cancel";
        cancelButton.className = "btn btn-danger btn-sm";

        cancelButton.addEventListener("click", () => {
            cancelBooking(booking.bookingID);
        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(cancelButton);

        row.appendChild(actionCell);
        bookingTableBody.appendChild(row);

    });

}


// Edit booking
function editBooking(booking) {

    document.getElementById("bookingID").value = booking.bookingID;
    document.getElementById("passengerName").value = booking.passengerName;
    document.getElementById("busNumber").value = booking.busNumber;
    document.getElementById("source").value = booking.source;
    document.getElementById("destination").value = booking.destination;
    document.getElementById("travelDate").value = booking.travelDate;
    document.getElementById("seatNumber").value = booking.seatNumber;
    document.getElementById("ticketFare").value = booking.ticketFare;

    document.querySelector("#bookingForm button[type='submit']").textContent =
        "Update Booking";

    document.getElementById("formMessage").textContent = "";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// Cancel booking
async function cancelBooking(id) {

    const confirmCancel = confirm(
        "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) {
        return;
    }

    try {

        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to cancel booking");
        }

        showMessage(
            formMessage,
            "Booking cancelled successfully!",
            "success"
        );

        loadBookings();

    } catch (error) {

        showMessage(formMessage, error.message, "danger");

    }

}


// Search booking by ID
async function searchByID() {

    const bookingID = document.getElementById("reportBookingID").value.trim();

    if (!bookingID || Number(bookingID) <= 0) {

        showMessage(
            reportMessage,
            "Please enter a valid Booking ID.",
            "warning"
        );

        return;
    }

    try {

        const response = await fetch(`${API_URL}/${bookingID}`);

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Booking not found.");
        }

        displayBookings([data]);

        showMessage(
            reportMessage,
            "1 booking found.",
            "success"
        );

    } catch (error) {

        displayBookings([]);

        showMessage(
            reportMessage,
            error.message,
            "danger"
        );

    }

}


// Search bookings by route
async function searchByRoute() {

    const source = document.getElementById("reportSource").value.trim();
    const destination = document.getElementById("reportDestination").value.trim();

    if (!source || !destination) {

        showMessage(
            reportMessage,
            "Please enter both source and destination.",
            "warning"
        );

        return;
    }

    const params = new URLSearchParams({
        source: source,
        dest: destination
    });

    searchBookings(`${API_URL}/reports/route?${params}`);

}


// Search bookings by date
async function searchByDate() {

    const travelDate = document.getElementById("reportDate").value;

    if (!travelDate) {

        showMessage(
            reportMessage,
            "Please select a travel date.",
            "warning"
        );

        return;
    }

    const params = new URLSearchParams({
        travelDate: travelDate
    });

    searchBookings(`${API_URL}/reports/date?${params}`);

}


// Search bookings by passenger
async function searchByPassenger() {

    const passengerName = document.getElementById("reportPassenger").value.trim();

    if (!passengerName) {

        showMessage(
            reportMessage,
            "Please enter a passenger name.",
            "warning"
        );

        return;
    }

    const params = new URLSearchParams({
        passengerName: passengerName
    });

    searchBookings(`${API_URL}/reports/passenger?${params}`);

}


// Common function for report searches
async function searchBookings(url) {

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Unable to retrieve report");
        }

        const bookings = await response.json();

        displayBookings(bookings);

        showMessage(
            reportMessage,
            bookings.length + " booking(s) found.",
            "success"
        );

    } catch (error) {

        displayBookings([]);

        showMessage(
            reportMessage,
            error.message,
            "danger"
        );

    }

}


// Clear all search fields and show all bookings
function clearSearch() {

    document.getElementById("reportBookingID").value = "";
    document.getElementById("reportSource").value = "";
    document.getElementById("reportDestination").value = "";
    document.getElementById("reportDate").value = "";
    document.getElementById("reportPassenger").value = "";

    reportMessage.textContent = "";
    reportMessage.className = "mt-3";

    loadBookings();

}


// Load bookings when page opens
document.addEventListener("DOMContentLoaded", loadBookings);
