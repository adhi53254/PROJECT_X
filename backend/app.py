
import os
import uuid
import pandas as pd

from flask import Flask, jsonify, request
from flask_cors import CORS
from werkzeug.utils import secure_filename

app = Flask(__name__)

# Upload configuration
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UPLOAD_FOLDER = os.path.join(BASE_DIR, "uploads")

app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER
app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024  # 10 MB

ALLOWED_EXTENSIONS = {"csv", "xlsx"}

os.makedirs(UPLOAD_FOLDER, exist_ok=True)

CORS(app, resources={
    r"/api/*": {
        "origins": ["http://localhost:5173"]
    }
})


def allowed_file(filename):
    return (
        "." in filename
        and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS
    )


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


@app.route("/api/upload", methods=["POST"])
def upload_dataset():

    if "file" not in request.files:
        return jsonify({
            "error": "No file provided"
        }), 400

    file = request.files["file"]

    if file.filename == "":
        return jsonify({
            "error": "No file selected"
        }), 400

    if not allowed_file(file.filename):
        return jsonify({
            "error": "Only CSV and XLSX files are allowed"
        }), 400

    original_filename = secure_filename(file.filename)
    extension = original_filename.rsplit(".", 1)[1].lower()

    try:
        # Validate that the file can be read
        if extension == "csv":
            dataframe = pd.read_csv(file.stream, nrows=5)
        else:
            dataframe = pd.read_excel(file.stream, nrows=5)

        if len(dataframe.columns) == 0:
            return jsonify({
                "error": "Dataset has no columns"
            }), 400

        # Generate a unique storage filename
        stored_filename = f"{uuid.uuid4().hex}.{extension}"
        file_path = os.path.join(
            app.config["UPLOAD_FOLDER"],
            stored_filename
        )

        file.stream.seek(0)
        file.save(file_path)

        return jsonify({
            "message": "Dataset uploaded successfully",
            "dataset_id": stored_filename,
            "filename": original_filename,
            "columns": dataframe.columns.tolist(),
            "preview": dataframe.fillna("").to_dict(orient="records")
        }), 201

    except Exception:
        return jsonify({
            "error": "Unable to read this dataset. Check the file format."
        }), 400


@app.errorhandler(413)
def file_too_large(error):
    return jsonify({
        "error": "File size exceeds the 10 MB limit"
    }), 413


if __name__ == "__main__":
    app.run(debug=True, port=5000)
