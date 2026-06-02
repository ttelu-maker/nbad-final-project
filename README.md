# T99 Clean Energy Dashboard

## Project Overview

**T99** is a Single Page Application (SPA) designed to visualize recent innovations in the Clean Energy sector. The application features a decoupled architecture with a **React** frontend and a **Python/Flask** backend, communicating securely via RESTful APIs.

This project was developed to demonstrate full-stack development capabilities, including:

- **Secure Authentication**: JWT (JSON Web Tokens) with Bcrypt password hashing.
- **Data Visualization**: Dynamic charts using Recharts.
- **Secure Deployment**: HTTPS implementation using self-signed certificates.
- **Production Hosting**: Frontend served via Apache HTTP Server on Port 80/443.

## Tech Stack

* **Frontend**: React, Vite, Axios, Recharts, CSS3 (Glassmorphism/Dark Mode).
* **Backend**: Python 3, Flask, Flask-JWT-Extended, MySQL Connector.
* **Database**: MySQL (Port 3308).
* **Server**: Apache HTTP Server 2.4.

## Installation & Execution

### 1. Database Setup

The application uses a MySQL database named `t99_db`.

1. Ensure your MySQL service is running on **Port 3308**.
2. The backend automatically initializes the database and tables on the first run.
3. **Default Credentials**:
   * Username: `Tejaswini`
   * Password: `Tejaswini`

### 2. Backend Setup

1. Navigate to the backend directory:
   ----------------------------------

   cd backend
   ----------
2. Install dependencies:
   ---------------------

   pip install -r requirements.txt
   -------------------------------
3. Start the server:
   -----------------

   python app.py
   -------------

   *The backend will run on `https://127.0.0.1:3000`.*

### 3. Frontend Setup (Production)

To meet the requirement of running on **Port 80**:

1. Build the frontend static files:
   --------------------------------

   cd frontend
   npm run build
   -------------

   *This creates a `dist` folder.*
2. Configure Apache to serve this `dist` folder (see `apache/t99.conf` for the configuration block).
3. Start Apache.
4. Access the app at **[https://localhost](https://localhost)**.

## References & Citations

The data and summary content for this dashboard were derived from the following source:

* **International Energy Agency (IEA)**. *World Energy Investment 2024*.
  * URL: [https://www.iea.org/reports/world-energy-investment-2024](https://www.iea.org/reports/world-energy-investment-2024)
  * *Usage*: Summary text on Dashboard and data trends for the "Global Clean Energy Investment" chart.
Project maintained by Tejaswini
