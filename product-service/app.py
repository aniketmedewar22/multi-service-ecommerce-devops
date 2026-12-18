from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

IMG = {
    "Electronics": "https://unsplash.com",
    "Mobiles": "https://unsplash.com",
    "Laptops": "https://unsplash.com",
    "Footwear": "https://unsplash.com",
    "Watches": "https://unsplash.com",
    "Fashion": "https://unsplash.com",
    "Home & Kitchen": "https://unsplash.com",
    "Sports": "https://unsplash.com"
}

raw_items = [
    ("Sony", "WH-1000XM5 ANC Headphones", 24990, "Electronics", "Tomorrow by 9 PM"),
    ("Bose", "QuietComfort Ultra Headphones", 29900, "Electronics", "In 2 Days"),
    ("JBL", "Flip 6 Waterproof Speaker", 9999, "Electronics", "Tomorrow by 6 PM"),
    ("Marshall", "Acton III Bluetooth Speaker", 24999, "Electronics", "In 2 Days"),
    ("Canon", "EOS R50 Mirrorless Camera", 68990, "Electronics", "In 2 Days"),
    ("Sony", "Alpha ZV-E10 Vlog Camera", 59990, "Electronics", "In 3 Days"),
    ("Apple", "AirPods Pro 2nd Gen USB-C", 24900, "Electronics", "Tomorrow by 5 PM"),
    ("Sennheiser", "Momentum 4 Wireless", 27990, "Electronics", "In 2 Days"),
    ("Logitech", "MX Master 3S Performance Mouse", 8995, "Electronics", "Tomorrow by 4 PM"),
    ("Keychron", "K2 Pro Mechanical Keyboard", 8499, "Electronics", "In 2 Days"),
    ("GoPro", "HERO12 Black Action Camera", 37990, "Electronics", "Tomorrow by 8 PM"),
    ("DJI", "Mini 4 Pro Fly More Drone", 94990, "Electronics", "In 3 Days"),
    ("Samsung", "Galaxy S24 Ultra 5G (256GB)", 129999, "Mobiles", "Tomorrow by 8 PM"),
    ("Apple", "iPhone 15 Pro Max (256GB)", 148900, "Mobiles", "Tomorrow by 6 PM"),
    ("OnePlus", "12 5G Flowy Emerald (16GB)", 64999, "Mobiles", "Same Day Delivery"),
    ("Google", "Pixel 8 Pro Obsidian", 98999, "Mobiles", "In 2 Days"),
    ("Nothing", "Phone (2) Dark Grey (256GB)", 39999, "Mobiles", "Tomorrow by 9 PM"),
    ("Xiaomi", "14 Ultra Leica Quad Camera", 99999, "Mobiles", "In 2 Days"),
    ("Samsung", "Galaxy Z Fold 5 5G", 154999, "Mobiles", "In 3 Days"),
    ("Apple", "iPhone 15 Plus Blue (128GB)", 82900, "Mobiles", "Tomorrow by 7 PM"),
    ("Vivo", "X100 Pro Zeiss Telephoto", 89999, "Mobiles", "In 2 Days"),
    ("Motorola", "Edge 50 Ultra Peach Fuzz", 54999, "Mobiles", "Tomorrow by 6 PM"),
    ("Realme", "GT 6T 5G Snapdragon 7+ Gen 3", 30999, "Mobiles", "Same Day Delivery"),
    ("iQOO", "12 5G Legend Edition", 52999, "Mobiles", "Tomorrow by 9 PM"),
    ("Apple", "MacBook Air M3 13-inch", 114900, "Laptops", "Tomorrow by 7 PM"),
    ("Dell", "XPS 13 Core i7 Ultrabook", 119990, "Laptops", "In 2 Days"),
    ("ASUS", "ROG Zephyrus G14 Gaming", 139990, "Laptops", "In 3 Days"),
    ("Lenovo", "ThinkPad X1 Carbon Gen 11", 145000, "Laptops", "In 2 Days"),
    ("HP", "Spectre x360 2-in-1 OLED", 128999, "Laptops", "Tomorrow by 9 PM"),
    ("Apple", "MacBook Pro 14 M3 Pro", 199900, "Laptops", "In 2 Days"),
    ("Acer", "Predator Helios Neo 16", 109990, "Laptops", "In 3 Days"),
    ("MSI", "Stealth 14 Studio RTX 4060", 124990, "Laptops", "In 2 Days"),
    ("Microsoft", "Surface Laptop 5 Touchscreen", 107999, "Laptops", "Tomorrow by 8 PM"),
    ("ASUS", "Zenbook 14 OLED Evo", 84990, "Laptops", "Tomorrow by 6 PM"),
    ("Lenovo", "Legion Pro 5i Gaming", 149990, "Laptops", "In 3 Days"),
    ("Nike", "Air Zoom Pegasus 40 Running", 8495, "Footwear", "Tomorrow by 8 PM"),
    ("Adidas", "Ultraboost Light Sneakers", 11999, "Footwear", "In 2 Days"),
    ("Puma", "Nitro Velocity Running Shoes", 6999, "Footwear", "Tomorrow by 6 PM"),
    ("New Balance", "574 Classic Lifestyle Shoes", 7999, "Footwear", "In 2 Days"),
    ("Skechers", "Arch Fit Walk Comfort", 5499, "Footwear", "Same Day Delivery"),
    ("Asics", "Gel-Nimbus 25 Marathon", 12999, "Footwear", "In 2 Days"),
    ("Nike", "Air Jordan 1 Mid Retro", 11495, "Footwear", "In 3 Days"),
    ("Converse", "Chuck Taylor All Star High", 4299, "Footwear", "Tomorrow by 9 PM"),
    ("Reebok", "Nano X3 Training Shoes", 8999, "Footwear", "In 2 Days"),
    ("Under Armour", "HOVR Phantom 3 Running", 9999, "Footwear", "Tomorrow by 7 PM"),
    ("Woodland", "Outdoor Trekking Leather Boots", 4495, "Footwear", "In 2 Days"),
    ("Apple", "Watch Series 9 GPS 45mm", 41900, "Watches", "Tomorrow by 5 PM"),
    ("Samsung", "Galaxy Watch 6 Classic", 31999, "Watches", "Tomorrow by 8 PM"),
    ("Fossil", "Grant Chronograph Leather", 9495, "Watches", "In 2 Days"),
    ("Titan", "Edge Ceramic Analog Watch", 14995, "Watches", "Same Day Delivery"),
    ("Garmin", "Forerunner 265 AMOLED", 46990, "Watches", "In 3 Days"),
    ("Casio", "G-Shock GA-2100 Stealth", 8995, "Watches", "Tomorrow by 9 PM"),
    ("Seiko", "5 Sports Automatic Diver", 24500, "Watches", "In 2 Days"),
    ("Tissot", "PRX Powermatic 80 Blue", 62500, "Watches", "In 3 Days"),
    ("Apple", "Watch Ultra 2 Titanium", 89900, "Watches", "Tomorrow by 6 PM"),
    ("Amazfit", "Balance AI Fitness Smartwatch", 19999, "Watches", "Tomorrow by 8 PM"),
    ("Citizen", "Eco-Drive Chronograph", 18900, "Watches", "In 2 Days"),
    ("Levi's", "511 Slim Fit Stretch Jeans", 2799, "Fashion", "Tomorrow by 6 PM"),
    ("Zara", "Men's Formal Linen Blazer", 5990, "Fashion", "In 2 Days"),
    ("H&M", "Heavyweight Cotton Hoodie", 2299, "Fashion", "Same Day Delivery"),
    ("Allen Solly", "Classic Polo T-Shirt", 1299, "Fashion", "Tomorrow by 9 PM"),
    ("Tommy Hilfiger", "Slim Fit Oxford Shirt", 3499, "Fashion", "In 2 Days"),
    ("Ray-Ban", "Aviator Polarized Sunglasses", 7890, "Fashion", "Tomorrow by 5 PM"),
    ("Oakley", "Holbrook Prizm Sunglasses", 8490, "Fashion", "In 2 Days"),
    ("Wildcraft", "35L Waterproof Backpack", 1899, "Fashion", "Same Day Delivery"),
    ("Samsonite", "Proxis Cabin Trolley Bag", 14500, "Fashion", "In 3 Days"),
    ("Calvin Klein", "Monogram Leather Belt & Wallet", 4999, "Fashion", "Tomorrow by 7 PM"),
    ("US Polo Assn", "Denim Casual Jacket", 3799, "Fashion", "In 2 Days"),
    ("Philips", "Digital Air Fryer HD9252", 8299, "Home & Kitchen", "Tomorrow by 7 PM"),
    ("Dyson", "V11 Absolute Vacuum Cleaner", 44900, "Home & Kitchen", "In 2 Days"),
    ("Nespresso", "Essenza Mini Coffee Maker", 16500, "Home & Kitchen", "In 3 Days"),
    ("Prestige", "Svachh Pressure Cooker 5L", 2499, "Home & Kitchen", "Same Day Delivery"),
    ("Bosch", "1000W Mixer Grinder Pro", 6499, "Home & Kitchen", "Tomorrow by 8 PM"),
    ("KitchenAid", "Artisan Stand Mixer 4.8L", 42999, "Home & Kitchen", "In 3 Days"),
    ("Dyson", "Purifier Cool Gen1 TP10", 39900, "Home & Kitchen", "In 2 Days"),
    ("DeLonghi", "Dedica Espresso Machine", 22999, "Home & Kitchen", "In 3 Days"),
    ("Instant Pot", "Duo 7-in-1 Electric Cooker", 8999, "Home & Kitchen", "Tomorrow by 6 PM"),
    ("Eureka Forbes", "Aquaguard RO+UV Purifier", 14999, "Home & Kitchen", "Tomorrow by 9 PM"),
    ("Wakefit", "Orthopedic Memory Foam Mattress", 11499, "Home & Kitchen", "In 3 Days"),
    ("Yonex", "Astrox 99 Pro Badminton", 8499, "Sports", "Tomorrow by 6 PM"),
    ("Decathlon", "20kg Adjustable Dumbbell Set", 3499, "Sports", "In 2 Days"),
    ("Wilson", "Blade 98 Tennis Racket", 14999, "Sports", "In 2 Days"),
    ("Nivia", "Shining Star FIFA Football", 1199, "Sports", "Same Day Delivery"),
    ("Boldfit", "TPE Anti-Slip Yoga Mat 6mm", 899, "Sports", "Tomorrow by 9 PM"),
    ("SG", "RSD Spark Kashmir Willow Bat", 2499, "Sports", "Tomorrow by 7 PM"),
    ("Cosco", "Super Volley Volleyball", 799, "Sports", "Same Day Delivery"),
    ("Speedo", "Biofuse 2.0 Swimming Goggles", 1599, "Sports", "Tomorrow by 8 PM"),
    ("Lifelong", "FitPro Spin Fitness Bike", 11999, "Sports", "In 3 Days"),
    ("Spalding", "NBA Street Outdoor Basketball", 1899, "Sports", "Tomorrow by 6 PM"),
    ("Victor", "Thruster K Falcon Racket", 9499, "Sports", "In 2 Days")
]

products = []
for idx, item in enumerate(raw_items, start=1):
    products.append({
        "id": idx,
        "brand": item[0],
        "name": item[1],
        "price": item[2],
        "category": item[3],
        "delivery": item[4],
        "image": IMG.get(item[3], IMG["Electronics"])
    })

@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "Product Service is healthy!", "total_products": len(products)}), 200

@app.route('/api/products', methods=['GET'])
def get_products():
    return jsonify(products), 200

@app.route('/api/products', methods=['POST'])
def add_product():
    data = request.json
    cat = data.get("category", "Electronics")
    new_prod = {
        "id": len(products) + 1,
        "brand": data.get("brand", "Generic"),
        "name": data.get("name"),
        "price": int(data.get("price")),
        "category": cat,
        "delivery": data.get("delivery", "In 2 Days"),
        "image": data.get("image") or IMG.get(cat, IMG["Electronics"])
    }
    products.insert(0, new_prod)
    return jsonify({"message": "Product Added!", "product": new_prod}), 201

@app.route('/api/products/<int:prod_id>', methods=['DELETE'])
def delete_product(prod_id):
    global products
    products = [p for p in products if p["id"] != prod_id]
    return jsonify({"message": "Product Deleted!"}), 200

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001)

