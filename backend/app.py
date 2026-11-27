# import sys

# from pathlib import Path

# from flask import (
#     Flask,
#     jsonify,
#     render_template,
#     request
# )


# ROOT = Path(__file__).resolve().parent.parent

# if str(ROOT) not in sys.path:

#     sys.path.insert(0, str(ROOT))


# from backend.database import (
#     init_db,
#     list_complaints,
#     get_stats
# )

# from backend.router import process_complaint


# app = Flask(

#     __name__,

#     template_folder=str(
#         ROOT / "frontend"
#     ),

#     static_folder=str(
#         ROOT / "static"
#     )

# )


# app.config["MAX_CONTENT_LENGTH"] = 16 * 1024


# # Create database automatically
# init_db()


# @app.route("/")
# def home():

#     return render_template("index.html")


# @app.route(
#     "/api/complaints",
#     methods=["POST"]
# )
# def create_complaint():

#     data = request.get_json(silent=True) or {}

#     message = (
#         data.get("message") or ""
#     ).strip()

#     if len(message) < 5:

#         return jsonify({

#             "error": "Please enter at least 5 characters."

#         }), 400

#     if len(message) > 2000:

#         return jsonify({

#             "error": "Complaint must be under 2000 characters."

#         }), 400

#     try:

#         result = process_complaint(message)

#         return jsonify(result), 201

#     except Exception:

#         app.logger.exception(
#             "Complaint processing failed"
#         )

#         return jsonify({

#             "error": "Unable to process complaint."

#         }), 500


# @app.route("/api/complaints", methods=["GET"])
# def get_complaints():

#     return jsonify(
#         list_complaints()
#     )


# @app.route("/api/stats", methods=["GET"])
# def dashboard_stats():

#     return jsonify(
#         get_stats()
#     )


# if __name__ == "__main__":

#     app.run(
#         debug=True
#     ) 


import os
import re
import sqlite3
import time
import uuid

from flask import Flask, request, jsonify, render_template


# ==========================================
# APP CONFIGURATION
# ==========================================

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

app = Flask(
    __name__,
    template_folder=os.path.join(BASE_DIR, "frontend"),
    static_folder=os.path.join(BASE_DIR, "static")
)

DATABASE_PATH = os.path.join(BASE_DIR, "data", "complaints.db")

os.makedirs(os.path.dirname(DATABASE_PATH), exist_ok=True)


# ==========================================
# DATABASE
# ==========================================

def get_db_connection():
    conn = sqlite3.connect(DATABASE_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_db_connection()

    conn.execute("""
        CREATE TABLE IF NOT EXISTS complaints (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            ticket_id TEXT UNIQUE NOT NULL,
            message TEXT NOT NULL,
            department TEXT DEFAULT 'Other',
            urgency TEXT DEFAULT 'Low',
            confidence REAL DEFAULT 0,
            status TEXT DEFAULT 'Pending',
            block TEXT,
            floor TEXT,
            room TEXT,
            latency_ms REAL DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    conn.commit()
    conn.close()


# ==========================================
# CLASSIFICATION
# ==========================================

def classify_complaint(message):
    text = message.lower()

    department = "Other"
    urgency = "Low"
    confidence = 0.65

    # Department detection
    if any(word in text for word in [
        "electricity", "electric", "light", "power",
        "bijli", "fan", "switch", "wiring"
    ]):
        department = "Electrical"

    elif any(word in text for word in [
        "water", "paani", "tap", "leak", "plumbing",
        "washroom", "toilet", "drain"
    ]):
        department = "Maintenance"

    elif any(word in text for word in [
        "wifi", "internet", "network", "computer",
        "laptop", "technical", "software"
    ]):
        department = "IT"

    elif any(word in text for word in [
        "clean", "garbage", "dust", "dirty",
        "safai", "hygiene", "sweeping"
    ]):
        department = "Sanitation"

    elif any(word in text for word in [
        "teacher", "professor", "class", "lecture",
        "exam", "marks", "attendance"
    ]):
        department = "Academic"

    elif any(word in text for word in [
        "security", "theft", "fight", "unsafe",
        "harassment", "guard", "emergency"
    ]):
        department = "Security"

    elif any(word in text for word in [
        "hostel", "room", "bed", "mess",
        "food", "warden"
    ]):
        department = "Hostel"

    # Urgency detection
    if any(word in text for word in [
        "emergency", "urgent", "danger", "fire",
        "accident", "immediately", "unsafe",
        "shock", "short circuit"
    ]):
        urgency = "High"
        confidence = 0.90

    elif any(word in text for word in [
        "not working", "broken", "problem",
        "issue", "complaint", "repair",
        "nahi", "not available"
    ]):
        urgency = "Medium"
        confidence = 0.80

    return department, urgency, confidence


# ==========================================
# LOCATION EXTRACTION
# ==========================================

def extract_location(message):
    block = None
    floor = None
    room = None

    block_match = re.search(
        r"\bblock\s*[-:]?\s*([a-z0-9]+)\b",
        message,
        re.IGNORECASE
    )

    floor_match = re.search(
        r"\b(?:floor)\s*[-:]?\s*([a-z0-9]+)\b",
        message,
        re.IGNORECASE
    )

    room_match = re.search(
        r"\broom\s*[-:]?\s*([a-z0-9]+)\b",
        message,
        re.IGNORECASE
    )

    if block_match:
        block = block_match.group(1)

    if floor_match:
        floor = floor_match.group(1)

    if room_match:
        room = room_match.group(1)

    return block, floor, room


# ==========================================
# HOME PAGE
# ==========================================

@app.route("/")
def home():
    return render_template("index.html")


# ==========================================
# ADMIN PAGE
# ==========================================

@app.route("/admin")
def admin():
    return render_template("admin.html")


# ==========================================
# SUBMIT COMPLAINT
# ==========================================

@app.route("/api/complaints", methods=["POST"])
def submit_complaint():

    start_time = time.time()

    data = request.get_json(silent=True) or {}

    message = str(data.get("message", "")).strip()

    if len(message) < 5:
        return jsonify({
            "error": "Please enter at least 5 characters."
        }), 400

    if len(message) > 2000:
        return jsonify({
            "error": "Complaint must be under 2000 characters."
        }), 400

    department, urgency, confidence = classify_complaint(message)

    block, floor, room = extract_location(message)

    latency_ms = round(
        (time.time() - start_time) * 1000,
        2
    )

    status = (
        "Human Review"
        if confidence < 0.60
        else "Pending"
    )

    ticket_id = "CC-" + uuid.uuid4().hex[:8].upper()

    conn = get_db_connection()

    try:
        conn.execute("""
            INSERT INTO complaints (
                ticket_id,
                message,
                department,
                urgency,
                confidence,
                status,
                block,
                floor,
                room,
                latency_ms
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            ticket_id,
            message,
            department,
            urgency,
            confidence,
            status,
            block,
            floor,
            room,
            latency_ms
        ))

        conn.commit()

    except sqlite3.Error as error:
        conn.close()

        return jsonify({
            "error": str(error)
        }), 500

    conn.close()

    return jsonify({
        "ticket_id": ticket_id,
        "department": department,
        "urgency": urgency,
        "confidence": confidence,
        "status": status,
        "block": block,
        "floor": floor,
        "room": room,
        "latency_ms": latency_ms,
        "message": "Complaint submitted successfully."
    }), 201


# ==========================================
# GET ALL COMPLAINTS
# ==========================================

@app.route("/api/complaints", methods=["GET"])
def get_complaints():

    conn = get_db_connection()

    rows = conn.execute("""
        SELECT *
        FROM complaints
        ORDER BY id DESC
    """).fetchall()

    conn.close()

    complaints = [dict(row) for row in rows]

    return jsonify(complaints)


# ==========================================
# TRACK COMPLAINT BY TICKET ID
# ==========================================

@app.route("/api/complaints/<ticket_id>", methods=["GET"])
@app.route("/api/track/<ticket_id>", methods=["GET"])
def track_complaint(ticket_id):

    conn = get_db_connection()

    complaint = conn.execute("""
        SELECT *
        FROM complaints
        WHERE ticket_id = ?
    """, (ticket_id.upper(),)).fetchone()

    conn.close()

    if complaint is None:
        return jsonify({
            "error": "Ticket not found."
        }), 404

    return jsonify(dict(complaint))


# ==========================================
# DASHBOARD STATISTICS
# ==========================================

@app.route("/api/stats", methods=["GET"])
def get_stats():

    conn = get_db_connection()

    total = conn.execute("""
        SELECT COUNT(*) FROM complaints
    """).fetchone()[0]

    human_review = conn.execute("""
        SELECT COUNT(*)
        FROM complaints
        WHERE status = 'Human Review'
    """).fetchone()[0]

    average_latency = conn.execute("""
        SELECT AVG(latency_ms)
        FROM complaints
    """).fetchone()[0]

    conn.close()

    return jsonify({
        "total": total,
        "human_review": human_review,
        "average_latency_ms": round(average_latency or 0, 2)
    })


# ==========================================
# UPDATE COMPLAINT STATUS
# ==========================================

@app.route("/api/complaints/<ticket_id>/status", methods=["PUT"])
def update_status(ticket_id):

    data = request.get_json(silent=True) or {}

    new_status = data.get("status", "").strip()

    allowed_statuses = [
        "Pending",
        "In Progress",
        "Resolved",
        "Human Review"
    ]

    if new_status not in allowed_statuses:
        return jsonify({
            "error": "Invalid status."
        }), 400

    conn = get_db_connection()

    cursor = conn.execute("""
        UPDATE complaints
        SET status = ?
        WHERE ticket_id = ?
    """, (
        new_status,
        ticket_id.upper()
    ))

    conn.commit()

    updated = cursor.rowcount

    conn.close()

    if updated == 0:
        return jsonify({
            "error": "Ticket not found."
        }), 404

    return jsonify({
        "message": "Status updated successfully.",
        "ticket_id": ticket_id.upper(),
        "status": new_status
    })


# ==========================================
# HEALTH CHECK
# ==========================================

@app.route("/health", methods=["GET"])
def health():
    return jsonify({
        "status": "running",
        "app": "CampusCare"
    })


# ==========================================
# START SERVER
# ==========================================

if __name__ == "__main__":
    init_db()

    app.run(
        debug=True,
        host="127.0.0.1",
        port=5000
    )
