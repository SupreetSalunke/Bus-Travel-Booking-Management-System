
const API_URL = "/api/v1/bus-bookings";

const bookingForm = document.getElementById("bookingForm");
const bookingTableBody = document.getElementById("bookingTableBody");
const formMessage = document.getElementById("formMessage");
const reportMessage = document.getElementById("reportMessage");

const searchByIDButton = document.getElementById("searchByIDButton");
const clearSearchButton = document.getElementById("clearSearchButton");
const showAllButton = document.getElementById("showAllButton");

const passengerNameInput = document.getElementById("passengerName");

// Set minimum travel date
document.getElementById("travelDate").min = new Date().toLocaleDateString("en-CA");
document.getElementById("reportDate").min = new Date().toLocaleDateString("en-CA");

// Event listeners
searchByIDButton.addEventListener("click", searchByID);
clearSearchButton.addEventListener("click", clearSearch);
showAllButton.addEventListener("click", loadBookings);

// Passenger name validation using input eventListener
passengerNameInput.addEventListener("input", function() {

    // Allow only uppercase letters, lowercase letters and spaces
    this.value = this.value.replace(/[^a-zA-Z ]/g, "");

});

// Display messages
function showMessage(element, message, type) {
    element.textContent = message;
    element.className = "mt-3 alert alert-" + type;
}

// Get error message
async function getErrorMessage(response) {
    try {
        const data = await response.json();
        return data.error || data.message || "Request failed";
    } catch {
        return "Request failed. HTTP Status: " + response.status;
    }
}

// Create or update booking
bookingForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const bookingID = document.getElementById("bookingID").value;

    const passengerName = passengerNameInput.value.trim();

    // Validate passenger name
    if (!/^[a-zA-Z]+(?: [a-zA-Z]+)*$/.test(passengerName)) {
        showMessage(
            formMessage,
            "Passenger name should contain only uppercase and lowercase letters.",
            "warning"
        );
        passengerNameInput.focus();
        return;
    }

    const source = document.getElementById("source").value;
    const destination = document.getElementById("destination").value;

    // Validate source and destination
    if (!source || !destination) {
        showMessage(formMessage, "Please select source and destination cities.", "warning");
        return;
    }

    if (source === destination) {
        showMessage(formMessage, "Source and destination cannot be the same.", "warning");
        return;
    }

    const bookingData = {
        passengerName: passengerName,
        source: source,
        destination: destination,
        travelDate: document.getElementById("travelDate").value,
        seatNumber: Number(document.getElementById("seatNumber").value)
    };

    try {
        let response;

        if (bookingID) {
            response = await fetch(`${API_URL}/${bookingID}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(bookingData)
            });
        } else {
            response = await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(bookingData)
            });
        }

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        const result = await response.json();

        showMessage(
            formMessage,
            bookingID
                ? "Booking updated successfully!"
                : "Booking created successfully! Booking ID: " + result.bookingID,
            "success"
        );

        bookingForm.reset();
        document.getElementById("bookingID").value = "";
        document.querySelector("#bookingForm button[type='submit']").textContent = "Save Booking";

        await loadBookings();

    } catch (error) {
        showMessage(formMessage, error.message, "danger");
        console.error("Booking Error:", error);
    }
});

// Load bookings
async function loadBookings() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        const bookings = await response.json();
        displayBookings(bookings);

    } catch (error) {
        bookingTableBody.replaceChildren();
        showMessage(formMessage, error.message, "danger");
        console.error("Load Bookings Error:", error);
    }
}

// Display bookings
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

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "btn btn-warning btn-sm me-2";
        editButton.addEventListener("click", () => editBooking(booking));

        const cancelButton = document.createElement("button");
        cancelButton.textContent = "Cancel";
        cancelButton.className = "btn btn-danger btn-sm";
        cancelButton.addEventListener("click", () => cancelBooking(booking.bookingID));

        actionCell.appendChild(editButton);
        actionCell.appendChild(cancelButton);

        row.appendChild(actionCell);
        bookingTableBody.appendChild(row);
    });
}

// Preserve an existing city when editing older bookings
function setSelectValue(selectElement, value) {

    const existingOption = Array.from(selectElement.options)
        .find(option => option.value === value);

    if (!existingOption && value) {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = value;
        selectElement.appendChild(option);
    }

    selectElement.value = value;
}

// Edit booking
function editBooking(booking) {

    document.getElementById("bookingID").value = booking.bookingID;

    document.getElementById("passengerName").value = booking.passengerName;

    setSelectValue(document.getElementById("source"), booking.source);
    setSelectValue(document.getElementById("destination"), booking.destination);

    document.getElementById("travelDate").value = booking.travelDate;
    document.getElementById("seatNumber").value = booking.seatNumber;

    document.querySelector("#bookingForm button[type='submit']").textContent = "Update Booking";

    formMessage.textContent = "";
    formMessage.className = "mt-3";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Cancel booking
async function cancelBooking(id) {

    if (!confirm("Are you sure you want to cancel this booking?")) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        showMessage(formMessage, "Booking cancelled successfully!", "success");

        await loadBookings();

    } catch (error) {
        showMessage(formMessage, error.message, "danger");
    }
}

// Search by ID
async function searchByID() {

    const bookingID = document.getElementById("reportBookingID").value.trim();

    if (!bookingID || Number(bookingID) <= 0) {
        showMessage(reportMessage, "Please enter a valid Booking ID.", "warning");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${bookingID}`);

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        const data = await response.json();

        displayBookings([data]);
        showMessage(reportMessage, "1 booking found.", "success");

    } catch (error) {
        displayBookings([]);
        showMessage(reportMessage, error.message, "danger");
    }
}

// Search by route
async function searchByRoute() {

    const source = document.getElementById("reportSource").value.trim();
    const destination = document.getElementById("reportDestination").value.trim();

    if (!source || !destination) {
        showMessage(reportMessage, "Please enter both source and destination.", "warning");
        return;
    }

    const params = new URLSearchParams({ source, dest: destination });

    searchBookings(`${API_URL}/reports/route?${params}`);
}

// Search by date
async function searchByDate() {

    const travelDate = document.getElementById("reportDate").value;

    if (!travelDate) {
        showMessage(reportMessage, "Please select a travel date.", "warning");
        return;
    }

    const params = new URLSearchParams({ travelDate });

    searchBookings(`${API_URL}/reports/date?${params}`);
}

// Search by passenger
async function searchByPassenger() {

    const passengerName = document.getElementById("reportPassenger").value.trim();

    if (!passengerName) {
        showMessage(reportMessage, "Please enter a passenger name.", "warning");
        return;
    }

    const params = new URLSearchParams({ passengerName });

    searchBookings(`${API_URL}/reports/passenger?${params}`);
}

// Common report search
async function searchBookings(url) {

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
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
        showMessage(reportMessage, error.message, "danger");
    }
}

// Clear search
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
