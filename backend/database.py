
# import sqlite3
# from pathlib import Path
# from datetime import datetime, timezone


# BASE_DIR = Path(__file__).resolve().parent.parent
# DB_PATH = BASE_DIR / "data" / "complaints.db"


# def get_connection():
#     DB_PATH.parent.mkdir(
#         parents=True,
#         exist_ok=True
#     )

#     connection = sqlite3.connect(DB_PATH)
#     connection.row_factory = sqlite3.Row

#     return connection


# def init_db():
#     with get_connection() as conn:
#         conn.execute("""
#             CREATE TABLE IF NOT EXISTS complaints (
#                 id INTEGER PRIMARY KEY AUTOINCREMENT,
#                 ticket_id TEXT UNIQUE NOT NULL,
#                 message TEXT NOT NULL,
#                 department TEXT NOT NULL,
#                 confidence REAL NOT NULL,
#                 urgency TEXT NOT NULL,
#                 block TEXT,
#                 floor TEXT,
#                 room TEXT,
#                 status TEXT NOT NULL,
#                 latency_ms REAL NOT NULL,
#                 estimated_cost REAL NOT NULL,
#                 created_at TEXT NOT NULL
#             )
#         """)

#         # Convert old status values without deleting records
#         conn.execute("""
#             UPDATE complaints
#             SET status = 'Pending'
#             WHERE status = 'Routed'
#         """)


# def save_complaint(item):
#     with get_connection() as conn:
#         conn.execute("""
#             INSERT INTO complaints (
#                 ticket_id,
#                 message,
#                 department,
#                 confidence,
#                 urgency,
#                 block,
#                 floor,
#                 room,
#                 status,
#                 latency_ms,
#                 estimated_cost,
#                 created_at
#             )
#             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
#         """, (
#             item["ticket_id"],
#             item["message"],
#             item["department"],
#             item["confidence"],
#             item["urgency"],
#             item["block"],
#             item["floor"],
#             item["room"],
#             item["status"],
#             item["latency_ms"],
#             item["estimated_cost"],
#             datetime.now(timezone.utc).isoformat()
#         ))


# def list_complaints(limit=100):
#     with get_connection() as conn:
#         rows = conn.execute("""
#             SELECT *
#             FROM complaints
#             ORDER BY id DESC
#             LIMIT ?
#         """, (limit,)).fetchall()

#         return [dict(row) for row in rows]


# def get_stats():
#     with get_connection() as conn:

#         total = conn.execute(
#             "SELECT COUNT(*) FROM complaints"
#         ).fetchone()[0]

#         review = conn.execute(
#             "SELECT COUNT(*) FROM complaints WHERE status = 'Human Review'"
#         ).fetchone()[0]

#         pending = conn.execute(
#             "SELECT COUNT(*) FROM complaints WHERE status = 'Pending'"
#         ).fetchone()[0]

#         in_progress = conn.execute(
#             "SELECT COUNT(*) FROM complaints WHERE status = 'In Progress'"
#         ).fetchone()[0]

#         resolved = conn.execute(
#             "SELECT COUNT(*) FROM complaints WHERE status = 'Resolved'"
#         ).fetchone()[0]

#         average = conn.execute(
#             "SELECT AVG(latency_ms) FROM complaints"
#         ).fetchone()[0] or 0

#         departments = conn.execute("""
#             SELECT department, COUNT(*) AS count
#             FROM complaints
#             GROUP BY department
#             ORDER BY count DESC
#         """).fetchall()

#         return {
#             "total": total,
#             "human_review": review,
#             "pending": pending,
#             "in_progress": in_progress,
#             "resolved": resolved,
#             "average_latency_ms": round(average, 2),
#             "by_department": [dict(row) for row in departments]
#         }


# def update_complaint_status(ticket_id, status):
#     allowed_statuses = [
#         "Pending",
#         "In Progress",
#         "Resolved",
#         "Human Review"
#     ]

#     if status not in allowed_statuses:
#         return False

#     with get_connection() as conn:
#         cursor = conn.execute("""
#             UPDATE complaints
#             SET status = ?
#             WHERE ticket_id = ?
#         """, (status, ticket_id))

#         return cursor.rowcount > 0

# import sqlite3
# from pathlib import Path
# from datetime import datetime, timezone


# BASE_DIR = Path(__file__).resolve().parent.parent

# DB_PATH = (
#     BASE_DIR
#     / "data"
#     / "complaints.db"
# )


# def get_connection():
#     DB_PATH.parent.mkdir(
#         parents=True,
#         exist_ok=True
#     )

#     connection = sqlite3.connect(
#         DB_PATH,
#         timeout=10
#     )

#     connection.row_factory = sqlite3.Row

#     return connection


# def init_db():
#     with get_connection() as conn:

#         conn.execute("""
#             CREATE TABLE IF NOT EXISTS complaints (
#                 id INTEGER PRIMARY KEY AUTOINCREMENT,
#                 ticket_id TEXT UNIQUE NOT NULL,
#                 message TEXT NOT NULL,
#                 department TEXT NOT NULL,
#                 confidence REAL NOT NULL,
#                 urgency TEXT NOT NULL,
#                 block TEXT,
#                 floor TEXT,
#                 room TEXT,
#                 status TEXT NOT NULL,
#                 latency_ms REAL NOT NULL,
#                 estimated_cost REAL NOT NULL,
#                 created_at TEXT NOT NULL
#             )
#         """)

#         # Migrate older status values
#         conn.execute("""
#             UPDATE complaints
#             SET status = 'Pending'
#             WHERE status = 'Routed'
#         """)

#         conn.commit()


# def save_complaint(item):
#     with get_connection() as conn:

#         conn.execute("""
#             INSERT INTO complaints (
#                 ticket_id,
#                 message,
#                 department,
#                 confidence,
#                 urgency,
#                 block,
#                 floor,
#                 room,
#                 status,
#                 latency_ms,
#                 estimated_cost,
#                 created_at
#             )
#             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
#         """, (
#             item["ticket_id"],
#             item["message"],
#             item["department"],
#             item["confidence"],
#             item["urgency"],
#             item["block"],
#             item["floor"],
#             item["room"],
#             item["status"],
#             item["latency_ms"],
#             item["estimated_cost"],
#             datetime.now(
#                 timezone.utc
#             ).isoformat()
#         ))

#         conn.commit()


# def list_complaints(limit=100):
#     with get_connection() as conn:

#         rows = conn.execute("""
#             SELECT *
#             FROM complaints
#             ORDER BY id DESC
#             LIMIT ?
#         """, (limit,)).fetchall()

#         return [
#             dict(row)
#             for row in rows
#         ]


# def get_stats():
#     with get_connection() as conn:

#         total = conn.execute("""
#             SELECT COUNT(*)
#             FROM complaints
#         """).fetchone()[0]

#         review = conn.execute("""
#             SELECT COUNT(*)
#             FROM complaints
#             WHERE status = 'Human Review'
#         """).fetchone()[0]

#         pending = conn.execute("""
#             SELECT COUNT(*)
#             FROM complaints
#             WHERE status = 'Pending'
#         """).fetchone()[0]

#         in_progress = conn.execute("""
#             SELECT COUNT(*)
#             FROM complaints
#             WHERE status = 'In Progress'
#         """).fetchone()[0]

#         resolved = conn.execute("""
#             SELECT COUNT(*)
#             FROM complaints
#             WHERE status = 'Resolved'
#         """).fetchone()[0]

#         average = conn.execute("""
#             SELECT AVG(latency_ms)
#             FROM complaints
#         """).fetchone()[0] or 0

#         departments = conn.execute("""
#             SELECT department, COUNT(*) AS count
#             FROM complaints
#             GROUP BY department
#             ORDER BY count DESC
#         """).fetchall()

#         return {
#             "total": total,
#             "human_review": review,
#             "pending": pending,
#             "in_progress": in_progress,
#             "resolved": resolved,
#             "average_latency_ms": round(
#                 average,
#                 2
#             ),
#             "by_department": [
#                 dict(row)
#                 for row in departments
#             ]
#         }


# def update_complaint_status(
#     ticket_id,
#     status
# ):
#     allowed_statuses = [
#         "Pending",
#         "In Progress",
#         "Resolved",
#         "Human Review"
#     ]

#     if status not in allowed_statuses:
#         return False

#     with get_connection() as conn:

#         cursor = conn.execute("""
#             UPDATE complaints
#             SET status = ?
#             WHERE ticket_id = ?
#         """, (
#             status,
#             ticket_id
#         ))

#         conn.commit()

#         return cursor.rowcount > 0 



import sqlite3
from pathlib import Path
from datetime import datetime, timezone


BASE_DIR = Path(__file__).resolve().parent.parent
DB_PATH = BASE_DIR / "data" / "complaints.db"


def get_connection():
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)

    connection = sqlite3.connect(DB_PATH, timeout=10)
    connection.row_factory = sqlite3.Row

    return connection


def current_time():
    return datetime.now(timezone.utc).isoformat()


def init_db():
    with get_connection() as conn:

        conn.execute("""
            CREATE TABLE IF NOT EXISTS complaints (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                ticket_id TEXT UNIQUE NOT NULL,
                message TEXT NOT NULL,
                department TEXT NOT NULL,
                confidence REAL NOT NULL,
                urgency TEXT NOT NULL,
                block TEXT,
                floor TEXT,
                room TEXT,
                status TEXT NOT NULL,
                latency_ms REAL NOT NULL,
                estimated_cost REAL NOT NULL,
                created_at TEXT NOT NULL
            )
        """)

        # Status history table
        conn.execute("""
            CREATE TABLE IF NOT EXISTS status_history (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                ticket_id TEXT NOT NULL,
                old_status TEXT,
                new_status TEXT NOT NULL,
                changed_at TEXT NOT NULL
            )
        """)

        # Notifications table
        conn.execute("""
            CREATE TABLE IF NOT EXISTS notifications (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                ticket_id TEXT NOT NULL,
                message TEXT NOT NULL,
                created_at TEXT NOT NULL,
                is_read INTEGER NOT NULL DEFAULT 0
            )
        """)

        # Old status migration
        conn.execute("""
            UPDATE complaints
            SET status = 'Pending'
            WHERE status = 'Routed'
        """)



        # Old status migration
        conn.execute("""
            UPDATE complaints
            SET status = 'Pending'
            WHERE status = 'Routed'
        """)

        # Add initial history for existing complaints
        conn.execute("""
            INSERT INTO status_history (
                ticket_id,
                old_status,
                new_status,
                changed_at
            )
            SELECT
                c.ticket_id,
                NULL,
                c.status,
                c.created_at
            FROM complaints c
            WHERE NOT EXISTS (
                SELECT 1
                FROM status_history h
                WHERE h.ticket_id = c.ticket_id
            )
        """)

        # Add initial notification for existing complaints
        conn.execute("""
            INSERT INTO notifications (
                ticket_id,
                message,
                created_at
            )
            SELECT
                c.ticket_id,
                'Your complaint is registered. Current status: ' || c.status,
                c.created_at
            FROM complaints c
            WHERE NOT EXISTS (
                SELECT 1
                FROM notifications n
                WHERE n.ticket_id = c.ticket_id
            )
        """)


        conn.commit()


def save_complaint(item):
    created_at = current_time()

    with get_connection() as conn:

        conn.execute("""
            INSERT INTO complaints (
                ticket_id,
                message,
                department,
                confidence,
                urgency,
                block,
                floor,
                room,
                status,
                latency_ms,
                estimated_cost,
                created_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            item["ticket_id"],
            item["message"],
            item["department"],
            item["confidence"],
            item["urgency"],
            item.get("block"),
            item.get("floor"),
            item.get("room"),
            item["status"],
            item["latency_ms"],
            item["estimated_cost"],
            created_at
        ))

        # Initial status history
        conn.execute("""
            INSERT INTO status_history (
                ticket_id,
                old_status,
                new_status,
                changed_at
            )
            VALUES (?, ?, ?, ?)
        """, (
            item["ticket_id"],
            None,
            item["status"],
            created_at
        ))

        # Initial notification
        conn.execute("""
            INSERT INTO notifications (
                ticket_id,
                message,
                created_at
            )
            VALUES (?, ?, ?)
        """, (
            item["ticket_id"],
            f"Your complaint has been submitted. Current status: {item['status']}.",
            created_at
        ))

        conn.commit()


def list_complaints(limit=100):
    with get_connection() as conn:

        rows = conn.execute("""
            SELECT *
            FROM complaints
            ORDER BY id DESC
            LIMIT ?
        """, (limit,)).fetchall()

        return [dict(row) for row in rows]


def get_stats():
    with get_connection() as conn:

        total = conn.execute(
            "SELECT COUNT(*) FROM complaints"
        ).fetchone()[0]

        review = conn.execute("""
            SELECT COUNT(*) FROM complaints
            WHERE status = 'Human Review'
        """).fetchone()[0]

        pending = conn.execute("""
            SELECT COUNT(*) FROM complaints
            WHERE status = 'Pending'
        """).fetchone()[0]

        in_progress = conn.execute("""
            SELECT COUNT(*) FROM complaints
            WHERE status = 'In Progress'
        """).fetchone()[0]

        resolved = conn.execute("""
            SELECT COUNT(*) FROM complaints
            WHERE status = 'Resolved'
        """).fetchone()[0]

        average = conn.execute("""
            SELECT AVG(latency_ms) FROM complaints
        """).fetchone()[0] or 0

        departments = conn.execute("""
            SELECT department, COUNT(*) AS count
            FROM complaints
            GROUP BY department
            ORDER BY count DESC
        """).fetchall()

        return {
            "total": total,
            "human_review": review,
            "pending": pending,
            "in_progress": in_progress,
            "resolved": resolved,
            "average_latency_ms": round(average, 2),
            "by_department": [dict(row) for row in departments]
        }


def update_complaint_status(ticket_id, status):
    allowed_statuses = [
        "Pending",
        "In Progress",
        "Resolved",
        "Human Review"
    ]

    if status not in allowed_statuses:
        return False

    with get_connection() as conn:

        complaint = conn.execute("""
            SELECT status
            FROM complaints
            WHERE ticket_id = ?
        """, (ticket_id,)).fetchone()

        if complaint is None:
            return False

        old_status = complaint["status"]

        # Avoid duplicate notifications for unchanged status
        if old_status == status:
            return True

        changed_at = current_time()

        conn.execute("""
            UPDATE complaints
            SET status = ?
            WHERE ticket_id = ?
        """, (status, ticket_id))

        # Record status history
        conn.execute("""
            INSERT INTO status_history (
                ticket_id,
                old_status,
                new_status,
                changed_at
            )
            VALUES (?, ?, ?, ?)
        """, (
            ticket_id,
            old_status,
            status,
            changed_at
        ))

        # Create notification
        conn.execute("""
            INSERT INTO notifications (
                ticket_id,
                message,
                created_at
            )
            VALUES (?, ?, ?)
        """, (
            ticket_id,
            f"Your complaint status changed from {old_status} to {status}.",
            changed_at
        ))

        conn.commit()

        return True


def get_complaint_tracking(ticket_id):
    with get_connection() as conn:

        complaint = conn.execute("""
            SELECT *
            FROM complaints
            WHERE ticket_id = ?
        """, (ticket_id,)).fetchone()

        if complaint is None:
            return None

        history = conn.execute("""
            SELECT old_status, new_status, changed_at
            FROM status_history
            WHERE ticket_id = ?
            ORDER BY id ASC
        """, (ticket_id,)).fetchall()

        notifications = conn.execute("""
            SELECT id, message, created_at, is_read
            FROM notifications
            WHERE ticket_id = ?
            ORDER BY id DESC
        """, (ticket_id,)).fetchall()

        return {
            "complaint": dict(complaint),
            "history": [dict(row) for row in history],
            "notifications": [dict(row) for row in notifications]
        }
