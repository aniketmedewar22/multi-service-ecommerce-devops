from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

orders = []

@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "Order Service is healthy!"}), 200

@app.route('/api/orders', methods=['GET'])
def get_orders():
    return jsonify(orders), 200

@app.route('/api/order', methods=['POST'])
def place_order():
    data = request.json
    new_order = {
        "order_id": f"ORD-{len(orders) + 1001}",
        "item_name": data.get("item_name"),
        "price": data.get("price"),
        "payment_method": data.get("payment_method", "UPI"),
        "delivery": data.get("delivery", "In 2 Days"),
        "customer_address": data.get("customer_address", "Nanded, Maharashtra"),
        "current_location": "Central Fulfillment Warehouse",
        "status": "Order Placed"
    }
    orders.insert(0, new_order)
    return jsonify({"message": "Order Placed Successfully!", "order": new_order}), 201

@app.route('/api/orders/<order_id>', methods=['PUT'])
def update_order(order_id):
    data = request.json
    for o in orders:
        if o["order_id"] == order_id:
            if "status" in data and data["status"]:
                o["status"] = data["status"]
            if "current_location" in data and data["current_location"]:
                o["current_location"] = data["current_location"]
            if "delivery" in data and data["delivery"]:
                o["delivery"] = data["delivery"]
            return jsonify({"message": "Order Updated!", "order": o}), 200
    return jsonify({"error": "Order not found"}), 404

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5003)

