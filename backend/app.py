from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)

# Allow requests from our React frontend
CORS(app, resources={
    r"/api/*": {
        "origins": ["http://localhost:5173"]
    }
})


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "project": "PROJECT X",
        "status": "running",
        "message": "AI Data Intelligence Backend is ready!"
    })


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "healthy",
        "backend": "Flask",
        "version": "1.0.0"
    })


if __name__ == "__main__":
    app.run(debug=True, port=5000)