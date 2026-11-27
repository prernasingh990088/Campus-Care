# import time
# import uuid

# from .classifier import classify_complaint

# from .extractor import (
#     extract_location,
#     detect_urgency
# )

# from .database import save_complaint


# REVIEW_THRESHOLD = 0.60


# def process_complaint(message):

#     start_time = time.perf_counter()

#     # Department classification
#     department, confidence, scores = classify_complaint(
#         message
#     )

#     # Location extraction
#     location = extract_location(message)

#     # Urgency detection
#     urgency = detect_urgency(message)

#     # Human review routing
#     if confidence < REVIEW_THRESHOLD:

#         status = "Human Review"

#     else:

#         status = "Routed"

#     # Processing time
#     latency = round(
#         (time.perf_counter() - start_time) * 1000,
#         2
#     )

#     # Unique ticket ID
#     ticket_id = (
#         "HCR-" + uuid.uuid4().hex[:8].upper()
#     )

#     item = {

#         "ticket_id": ticket_id,

#         "message": message,

#         "department": department,

#         "confidence": confidence,

#         "urgency": urgency,

#         "block": location["block"],

#         "floor": location["floor"],

#         "room": location["room"],

#         "status": status,

#         "latency_ms": latency,

#         # Local keyword classifier has no API charge
#         "estimated_cost": 0.0

#     }

#     # Save complaint
#     save_complaint(item)

#     item["department_scores"] = scores

#     return item

import time
import uuid

from backend.classifier import classify_complaint

from backend.extractor import (
    extract_location,
    detect_urgency
)

from backend.database import save_complaint


REVIEW_THRESHOLD = 0.60


def process_complaint(message):
    start_time = time.perf_counter()

    # Classify department
    department, confidence, scores = (
        classify_complaint(message)
    )

    # Extract location
    location = extract_location(message)

    # Detect urgency
    urgency = detect_urgency(message)

    # Decide routing status
    if confidence < REVIEW_THRESHOLD:
        status = "Human Review"
    else:
        status = "Pending"

    # Calculate processing time
    latency = round(
        (time.perf_counter() - start_time) * 1000,
        2
    )

    # Generate unique ticket
    ticket_id = (
        "HCR-"
        + uuid.uuid4().hex[:8].upper()
    )

    complaint = {
        "ticket_id": ticket_id,
        "message": message,
        "department": department,
        "confidence": confidence,
        "urgency": urgency,
        "block": location["block"],
        "floor": location["floor"],
        "room": location["room"],
        "status": status,
        "latency_ms": latency,
        "estimated_cost": 0.0,
    }

    # Save complaint in database
    save_complaint(complaint)

    # Include classification scores in response
    complaint["department_scores"] = scores

    return complaint