# T99 Clean Energy Dashboard

## Project Overview
**T99** is a Single Page Application (SPA) designed to visualize recent innovations in the Clean Energy sector. The application features a decoupled architecture with a **React** frontend and a **Python/Flask** backend, communicating securely via RESTful APIs.

This project was developed to demonstrate full-stack development capabilities, including:
-   **Secure Authentication**: JWT (JSON Web Tokens) with Bcrypt password hashing.
-   **Data Visualization**: Dynamic charts using Recharts.
-   **Secure Deployment**: HTTPS implementation using self-signed certificates.
-   **Production Hosting**: Frontend served via Apache HTTP Server on Port 80/443.

## Tech Stack
*   **Frontend**: React, Vite, Axios, Recharts, CSS3 (Glassmorphism/Dark Mode).
*   **Backend**: Python 3, Flask, Flask-JWT-Extended, MySQL Connector.
*   **Database**: MySQL (Port 3308).
*   **Server**: Apache HTTP Server 2.4.

## Prerequisites
*   Node.js & npm
*   Python 3.x
*   MySQL Server (Running on Port 3308)
*   Apache HTTP Server

## Installation & Execution

### 1. Database Setup
The application uses a MySQL database named `t99_db`.
1.  Ensure your MySQL service is running on **Port 3308**.
2.  The backend automatically initializes the database and tables on the first run.
3.  **Default Credentials**:
    *   Username: `Tejaswini`
    *   Password: `Tejaswini`

### 2. Backend Setup
1.  Navigate to the backend directory:
    ---------
    cd backend
    ---------
2.  Install dependencies:
    ---------
    pip install -r requirements.txt
    ---------
3.  Start the server:
    ---------
    python app.py
    ---------
    *The backend will run on `https://127.0.0.1:3000`.*

### 3. Frontend Setup (Production)
To meet the requirement of running on **Port 80**:
1.  Build the frontend static files:
    ---------
    cd frontend
    npm run build
    ---------
    *This creates a `dist` folder.*
2.  Configure Apache to serve this `dist` folder (see `apache/t99.conf` for the configuration block).
3.  Start Apache.
4.  Access the app at **[https://localhost](https://localhost)**.

*(For development, you can use `npm run dev` in the frontend folder to run on port 5173).*

## HTTPS & Security Implementation
This project implements **HTTPS** to ensure secure communication between the client and server.

### Why HTTPS?
Standard HTTP sends data in plain text, which is a security risk for login credentials. HTTPS encrypts this traffic using TLS/SSL.

### How it was implemented:
1.  **Certificate Generation**:
    We used a Python script (`cryptography` library) to generate a **Self-Signed Certificate** pair:
    *   `cert.pem` (Public Certificate)
    *   `key.pem` (Private Key)
2.  **Backend Configuration**:
    The Flask app is configured to use this SSL context:
    ---------
    app.run(ssl_context=('cert.pem', 'key.pem'))
    ---------
3.  **Frontend Configuration**:
    Vite was configured to use the same certificates for local development.
4.  **Apache Configuration**:
    The Apache VirtualHost on Port 443 is configured with `SSLEngine on` pointing to these certificate files.

*Note: Since these are self-signed certificates (not issued by a public CA like Verisign), browsers will display a "Not Secure" warning. This is expected behavior for local development. You must manually "Proceed" or install the certificate to the Trusted Root store.*

## References & Citations
The data and summary content for this dashboard were derived from the following source:

*   **International Energy Agency (IEA)**. *World Energy Investment 2024*.
    *   URL: [https://www.iea.org/reports/world-energy-investment-2024](https://www.iea.org/reports/world-energy-investment-2024)
    *   *Usage*: Summary text on Dashboard and data trends for the "Global Clean Energy Investment" chart.


