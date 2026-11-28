BUS TRAVEL BOOKING MANAGEMENT SYSTEM - PROJECT SKELETON

Import into Spring Tools for Eclipse:
1. Extract this ZIP file.
2. Open Spring Tools for Eclipse.
3. Select File > Import > Maven > Existing Maven Projects.
4. Browse to the extracted Bus-Travel-Booking-Management-System folder.
5. Select the project and click Finish.
6. Wait for Maven dependencies to download.

Before running:
1. Create a MySQL database named bus_booking_db.
2. Open src/main/resources/application.properties.
3. Replace YOUR_MYSQL_PASSWORD with your local MySQL password.
4. Confirm your MySQL username and server settings.

Package plan (based on the supplied mini-project specification):
- controller: REST API endpoints
- dto: request/response data transfer object(s)
- entity: BusBooking entity mapped to BusBookings
- repository: Spring Data JPA repository
- service: service interface
- service/impl: service implementation and business rules
- exception: application-specific exception handling
- resources/static: HTML, CSS and JavaScript frontend

The required frontend files will be:
- src/main/resources/static/index.html
- src/main/resources/static/css/style.css
- src/main/resources/static/js/app.js

This is a project structure/template, not the completed application.
Business logic, DTOs, repository methods, controllers, frontend code and tests
will be added step by step during development.
