from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

services = [
    {"id": 101, "name": "Split AC Deep Jet Service", "price": 599, "provider": "UrbanCool Pro", "eta": "Arrives in 60 Mins"},
    {"id": 102, "name": "Full Home Deep Cleaning", "price": 2499, "provider": "SparkleHome", "eta": "Next Available Slot: 10 AM"},
    {"id": 103, "name": "Emergency Plumbing & Pipe Fix", "price": 349, "provider": "QuickFix Experts", "eta": "Arrives in 45 Mins"},
    {"id": 104, "name": "Certified Electrician Visit", "price": 299, "provider": "PowerPro Services", "eta": "Arrives in 45 Mins"},
    {"id": 105, "name": "RO Water Purifier Filter Change", "price": 1199, "provider": "AquaCare", "eta": "Today by 5 PM"},
    {"id": 106, "name": "Sofa & Carpet Shampooing", "price": 899, "provider": "CleanNest", "eta": "Tomorrow Morning"},
    {"id": 107, "name": "Laptop & PC Doorstep Repair", "price": 499, "provider": "TechSquad", "eta": "Arrives in 90 Mins"},
    {"id": 108, "name": "Pest Control Treatment", "price": 999, "provider": "SafeHome Shield", "eta": "Tomorrow by 11 AM"}
]

bookings = []

@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "Booking Service is healthy!"}), 200

@app.route('/api/services', methods=['GET'])
def get_services():
    return jsonify(services), 200

@app.route('/api/book', methods=['POST'])
def create_booking():
    data = request.json
    booking_entry = {
        "booking_id": f"BKG-{len(bookings) + 501}",
        "service_name": data.get("service_name"),
        "price": data.get("price", 0),
        "payment_method": data.get("payment_method", "UPI"),
        "status": "Confirmed"
    }
    bookings.append(booking_entry)
    return jsonify({"message": "Service Booked!", "booking": booking_entry}), 201

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5002)

