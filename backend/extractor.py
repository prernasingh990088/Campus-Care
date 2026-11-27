import re


def extract_location(message):
    text = message.lower()

    block = None
    floor = None
    room = None

    # Block: Block A, Block-2, Block C
    match = re.search(
        r"\bblock\s*[-:]?\s*([a-z0-9]+)\b",
        text
    )

    if match:
        block = match.group(1).upper()

    # Floor: Floor 2, Floor-3, Flr 4
    match = re.search(
        r"\b(?:floor|flr)\s*[-:]?\s*(\d+)\b",
        text
    )

    if match:
        floor = match.group(1)

    # Floor: 1st floor, 2nd floor, 3rd floor
    if floor is None:
        match = re.search(
            r"\b(\d+)(?:st|nd|rd|th)\s+floor\b",
            text
        )

        if match:
            floor = match.group(1)

    # Room: Room 101, Room No. 12, Room A-12
    match = re.search(
        r"\broom\s*(?:no\.?\s*)?[-:]?\s*"
        r"([a-z0-9]+(?:-[a-z0-9]+)?)\b",
        text
    )

    if match:
        room = match.group(1).upper()

    return {
        "block": block,
        "floor": floor,
        "room": room
    }


def detect_urgency(message):
    text = message.lower()

    high_words = [
        "emergency",
        "urgent",
        "danger",
        "fire",
        "smoke",
        "shock",
        "sparking",
        "flood",
        "flooding",
        "unsafe",
        "short circuit",
        "electric shock",
        "gas leak",
        "accident"
    ]

    medium_words = [
        "leak",
        "leaking",
        "broken",
        "not working",
        "problem",
        "issue",
        "kharab",
        "kharaab",
        "din se",
        "days",
        "damaged",
        "repair",
        "repair needed"
    ]

    # High priority
    if any(word in text for word in high_words):
        return "High"

    # Medium priority
    if any(word in text for word in medium_words):
        return "Medium"

    # Default priority
    return "Low"