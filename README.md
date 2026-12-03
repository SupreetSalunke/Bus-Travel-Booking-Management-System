# Bus Travel Booking Management System

**Live Project:** https://bus-travel-booking-management-system-production.up.railway.app

A web-based Bus Travel Booking Management System developed using Spring Boot, MySQL, HTML, CSS, Bootstrap, and JavaScript. The application allows users to add, view, update, cancel, and search bus bookings through a simple and user-friendly interface.

## Features

- Add new bus bookings.
- Automatically generate bus numbers.
- Automatically generate random ticket fares between ₹300 and ₹1000.
- View all available bookings.
- Search bookings using booking ID.
- Update existing booking details.
- Delete or cancel bookings.
- Search bookings by source and destination.
- Search bookings by travel date.
- Search bookings by passenger name.
- Validate passenger and booking details.
- Prevent duplicate seat bookings for the same bus and travel date.
- Restrict seat numbers to the range of 1–50.
- Prevent booking for past travel dates.
- Responsive and user-friendly interface.

## Technologies Used

**Frontend**
- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- Fetch API

**Backend**
- Java
- Spring Boot 3.3.5
- Spring Data JPA
- Hibernate
- REST API

**Database**
- MySQL

**Tools**
- Eclipse / Spring Tools Suite
- MySQL Workbench
- Postman
- Git and GitHub
- Railway (Deployment)

## Project Architecture

The Bus Travel Booking Management System follows a layered architecture using Spring Boot. The project is organized into different packages, with each package responsible for a specific task. This structure improves code organization, maintainability, and separation of concerns.

### Project Structure

```text
Bus-Travel-Booking-Management-System/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/example/bustravelbooking/
│       │       │
│       │       ├── controller/
│       │       │   └── BusBookingController.java
│       │       │
│       │       ├── service/
│       │       │   ├── BusBookingService.java
│       │       │   └── impl/
│       │       │       └── BusBookingServiceImpl.java
│       │       │
│       │       ├── repository/
│       │       │   └── BusBookingRepository.java
│       │       │
│       │       ├── entity/
│       │       │   └── BusBooking.java
│       │       │
│       │       ├── dto/
│       │       │   └── BusBookingDTO.java
│       │       │
│       │       └── BusTravelBookingApplication.java
│       │
│       └── resources/
│           ├── static/
│           │   ├── css/
│           │   │   └── style.css
│           │   ├── js/
│           │   │   └── app.js
│           │   └── index.html
│           │
│           └── application.properties
│
├── screenshots/
│   ├── ui/
│   └── postman/
│
├── pom.xml
└── README.md
```

### Description of Project Components

**1. Controller Layer**
- Handles incoming HTTP requests.
- Defines REST API endpoints for booking operations.
- Communicates with the Service Layer.

**2. Service Layer**
- Contains the business logic of the application.
- Performs booking operations and validations.
- Handles adding, updating, deleting, and retrieving bookings.

**3. Repository Layer**
- Handles communication with the MySQL database.
- Uses Spring Data JPA to perform database operations.

**4. Entity Layer**
- Contains the `BusBooking` entity class.
- Represents booking records in the MySQL database.

**5. DTO Layer**
- Contains the `BusBookingDTO` class.
- Transfers booking information between the frontend and backend.

**6. Frontend Static Resources**
- `index.html` defines the webpage structure.
- `style.css` manages the webpage appearance and layout.
- `app.js` handles frontend interactions and API communication.

**7. Application Properties**
- Contains application configuration.
- Defines database connection settings and server configuration.

**8. Main Application Class**
- `BusTravelBookingApplication.java` is the entry point of the Spring Boot application.
- Starts the application using Spring Boot.

### Working Flow

1. The user enters booking details through the frontend.
2. JavaScript collects the details and sends an HTTP request to the Spring Boot REST API using Fetch API.
3. The Controller Layer receives the request.
4. The Service Layer performs business logic and validation.
5. The Repository Layer communicates with the MySQL database using Spring Data JPA.
6. The backend sends a JSON response to the frontend.
7. JavaScript processes the response and displays the result to the user.

## REST API Endpoints

**Base URL:**

```text
https://bus-travel-booking-management-system-production.up.railway.app/api/v1/bus-bookings
```

| Operation | HTTP Method | Endpoint |
|---|---|---|
| Add Booking | POST | `/` |
| Get All Bookings | GET | `/` |
| Get Booking by ID | GET | `/{id}` |
| Update Booking | PUT | `/{id}` |
| Delete Booking | DELETE | `/{id}` |
| Search by Source and Destination | GET | `/reports/route?source={source}&dest={destination}` |
| Search by Travel Date | GET | `/reports/date?travelDate={date}` |
| Search by Passenger Name | GET | `/reports/passenger?passengerName={name}` |

## Database Configuration

The application uses MySQL as its relational database.

To configure the database locally:

1. Install MySQL Server.
2. Create a database named `bus_booking_db`.
3. Configure the database connection in `application.properties` using your local database credentials or environment variables.
4. Run the Spring Boot application.

For deployment, database connection details are configured using Railway environment variables.

**Note:** Do not commit actual database passwords or other sensitive credentials to GitHub.

## How to Run the Project Locally

### Prerequisites

- Java JDK 17 or later
- Maven
- MySQL Server
- Eclipse IDE / Spring Tools Suite

### Steps

1. Clone the repository:

```bash
git clone https://github.com/SupreetSalunke/Bus-Travel-Booking-Management-System.git
```

2. Open the project in Eclipse or Spring Tools Suite.

3. Create the MySQL database:

```sql
CREATE DATABASE bus_booking_db;
```

4. Configure your local database connection.

5. Run the main Spring Boot application:

```text
BusTravelBookingApplication.java
```

6. Open the application in your browser:

```text
http://localhost:8080
```

## Screenshots

### Application UI

#### 1. Add Booking

![Add Booking](screenshots/ui/add.png)

#### 2. Show Bookings

![Show Bookings](screenshots/ui/showbookings.png)

#### 3. Search Bookings

![Search Bookings](screenshots/ui/searchby.png)

### Postman API Testing

#### 1. Get All Bookings

![Get All Bookings](screenshots/postman/get-all-bookings.png)

#### 2. Get Booking by ID

![Get Booking by ID](screenshots/postman/get-booking-by-id.png)

#### 3. Add Booking (POST)

![Add Booking](screenshots/postman/post-booking.png)

#### 4. Update Booking (PUT)

![Update Booking](screenshots/postman/put-update-booking.png)

#### 5. Delete Booking

![Delete Booking](screenshots/postman/delete-booking.png)

#### 6. Search by Source and Destination

![Search by Route](screenshots/postman/get-bookings-by-route.png)

#### 7. Search by Travel Date

![Search by Date](screenshots/postman/get-bookings-by-date.png)

#### 8. Search by Passenger Name

![Search by Passenger Name](screenshots/postman/get-bookings-by-name.png)

## Deployment

The application is deployed using **Railway**.

- **Live Application:** https://bus-travel-booking-management-system-production.up.railway.app
- **Backend:** Spring Boot
- **Database:** Railway MySQL
- **Source Code:** https://github.com/SupreetSalunke/Bus-Travel-Booking-Management-System

## GitHub Repository

https://github.com/SupreetSalunke/Bus-Travel-Booking-Management-System

## Author

**Supreet R. Salunke**

- GitHub: https://github.com/SupreetSalunke
- LinkedIn: https://www.linkedin.com/in/supreet-salunke-0a1113368/

---

*This project was developed as an academic mini project to demonstrate full-stack web development, REST API development, database integration, and CRUD operations using Spring Boot and MySQL.*