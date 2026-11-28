# Bus Travel Booking Management System

A web-based bus travel booking management application developed using Spring Boot, MySQL, HTML, CSS, Bootstrap 5, and JavaScript.

## Features

- Add, view, update, and cancel bus bookings.
- Validate passenger and journey details.
- Prevent duplicate seat bookings for the same bus and travel date.
- Ensure seat numbers are between 1 and 50.
- Prevent bookings for past travel dates.
- Generate booking reports based on route, travel date, and passenger name.

## Technologies Used

- **Backend:** Java, Spring Boot, Spring Data JPA, REST APIs
- **Frontend:** HTML5, CSS3, Bootstrap 5, JavaScript, Fetch API
- **Database:** MySQL
- **Tools:** Spring Tools for Eclipse (STS), MySQL Workbench, Git, GitHub

## Project Architecture

- **Controller Layer:** Handles HTTP requests and responses.
- **Service Layer:** Implements booking operations and business validations.
- **Repository Layer:** Performs database operations using Spring Data JPA.
- **Entity Layer:** Maps Java objects to database tables.
- **DTO Layer:** Transfers booking data between frontend and backend.

## REST API Endpoints

Base URL: `/api/v1/bus-bookings`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/` | Add a booking |
| GET | `/` | View all bookings |
| GET | `/{id}` | Get booking by ID |
| PUT | `/{id}` | Update a booking |
| DELETE | `/{id}` | Cancel a booking |
| GET | `/reports/route` | Route-based report |
| GET | `/reports/date` | Date-based report |
| GET | `/reports/passenger` | Passenger-based report |

## Database Configuration

1. Create a MySQL database named `bus_booking_db`.
2. Configure your database username.
3. Set the `DB_PASSWORD` environment variable with your MySQL password.
4. Run the Spring Boot application.

## Running the Project

1. Clone this repository 

## Screenshots

### Add Booking
![Add Booking](screenshots/add.png)

### Show Bookings
![Show Bookings](screenshots/showbookings.png)

### Search Bookings
![Search Bookings](screenshots/searchby.png)