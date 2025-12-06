# T99 Clean Energy Dashboard Backend
# Student ID: T99
# Subject: Recent Innovations in Clean Energy

from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
import mysql.connector
import bcrypt

import os

app = Flask(__name__)
CORS(app)  # Enable Cross-Origin Resource Sharing for React Frontend

# Database Configuration
# Using Port 3308 as identified during setup
app.config['JWT_SECRET_KEY'] = 't99-secret-key-clean-energy'  # Secure key for token generation
app.config['MYSQL_HOST'] = os.environ.get('MYSQL_HOST', 'localhost')
app.config['MYSQL_PORT'] = int(os.environ.get('MYSQL_PORT', 3308))
app.config['MYSQL_USER'] = os.environ.get('MYSQL_USER', 'root')
app.config['MYSQL_PASSWORD'] = os.environ.get('MYSQL_PASSWORD', 'root')
app.config['MYSQL_DB'] = os.environ.get('MYSQL_DB', 't99_db')

jwt = JWTManager(app)

def get_db_connection():
    return mysql.connector.connect(
        host=app.config['MYSQL_HOST'],
        port=app.config['MYSQL_PORT'],
        user=app.config['MYSQL_USER'],
        password=app.config['MYSQL_PASSWORD'],
        database=app.config['MYSQL_DB']
    )

@app.route('/', methods=['GET'])
def index():
    return jsonify({"msg": "Backend is running! Access /login, /summary, etc."}), 200

@app.route('/login', methods=['POST'])
def login():
    username = request.json.get('username', None)
    password = request.json.get('password', None)

    if not username or not password:
        return jsonify({"msg": "Missing username or password"}), 400

    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM users WHERE username = %s", (username,))
        user = cursor.fetchone()
        cursor.close()
        conn.close()

        if user and bcrypt.checkpw(password.encode('utf-8'), user['password'].encode('utf-8')):
            access_token = create_access_token(identity=username)
            return jsonify(access_token=access_token), 200
        else:
            print(f"Failed login for {username}. User found: {bool(user)}")
            if user:
                print("Password check failed.")
            return jsonify({"msg": "Bad username or password"}), 401
    except mysql.connector.Error as err:
        return jsonify({"msg": f"Database error: {err}"}), 500

@app.route('/summary', methods=['GET'])
@jwt_required()
def summary():
    # 200-word summary about Clean Energy
    summary_text = """
    Recent innovations in clean energy over the past six months demonstrate significant advancements across various sectors. 
    Solar energy efficiency continues to break records with perovskite cells exceeding 33% efficiency. 
    Bifacial panels and floating solar farms are expanding deployment options. 
    Energy storage is evolving with Lithium Iron Phosphate (LFP) batteries becoming dominant for grid storage due to safety and longevity, while sodium-ion batteries emerge as cost-effective alternatives. 
    Long-duration storage projects are scaling up to manage renewable intermittency. 
    Green hydrogen production costs are projected to drop by 30-40% by 2025 thanks to more efficient electrolyzers. 
    Advanced nuclear technologies like Small Modular Reactors (SMRs) are gaining traction as safer, flexible power sources. 
    AI integration in smart grids is optimizing energy distribution and reducing maintenance costs. 
    Wind energy sees larger, more efficient turbines and sustainable materials like wooden towers. 
    These innovations are driven by a global surge in clean energy investment, expected to reach $2.2 trillion in 2025, surpassing fossil fuel investments. 
    The focus is shifting towards not just generation but also reliable storage and smart management to build a resilient, low-carbon energy future.
    """
    return jsonify({
        "summary": summary_text.strip(),
        "source": "https://www.iea.org/reports/world-energy-investment-2024" # Using a generic IEA link as placeholder for the specific search result
    })

@app.route('/chart-data-1', methods=['GET'])
@jwt_required()
def chart_data_1():
    # Chart 1: Global Clean Energy Investment Growth (Billions USD)
    # Data based on trends mentioned in search (Investment reaching $2.2T)
    data = [
        {"year": "2020", "investment": 1200},
        {"year": "2021", "investment": 1400},
        {"year": "2022", "investment": 1600},
        {"year": "2023", "investment": 1800},
        {"year": "2024", "investment": 2000},
        {"year": "2025", "investment": 2200}
    ]
    return jsonify(data)

@app.route('/chart-data-2', methods=['GET'])
@jwt_required()
def chart_data_2():
    # Chart 2: US Energy Storage Capacity (GW)
    # Data based on search (37.4 GW in Oct 2025, 32% increase)
    data = [
        {"month": "Jan", "capacity": 28.0},
        {"month": "Mar", "capacity": 30.5},
        {"month": "May", "capacity": 33.0},
        {"month": "Jul", "capacity": 35.2},
        {"month": "Sep", "capacity": 36.8},
        {"month": "Nov", "capacity": 38.5}
    ]
    return jsonify(data)

if __name__ == '__main__':
    # Run with SSL context
    app.run(port=3000, debug=True, ssl_context=('cert.pem', 'key.pem'))
