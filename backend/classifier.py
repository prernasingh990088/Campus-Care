# 

import re


DEPARTMENTS = {
    "Plumbing": [
        "tap", "nal", "pipe", "leak", "leaking",
        "water", "paani", "washroom", "toilet",
        "flush", "drain", "sink", "plumber",
        "bathroom", "nalk", "water leakage",
        "pani", "paani nahi", "seepage"
    ],

    "Electrical": [
        "electricity", "electric", "bijli",
        "light", "fan", "switch", "socket",
        "wire", "current", "shock", "bulb",
        "voltage", "power cut", "sparking",
        "short circuit", "electric shock"
    ],

    "Wi-Fi": [
        "wifi", "wi-fi", "internet", "network",
        "router", "broadband", "net nahi",
        "slow internet", "connection",
        "internet nahi", "wifi not working",
        "no internet"
    ],

    "Mess": [
        "mess", "food", "khana", "meal",
        "breakfast", "lunch", "dinner",
        "canteen", "roti", "sabzi",
        "taste", "stale", "uncooked",
        "thanda khana", "bad food"
    ],

    "Academic": [
        "teacher", "faculty", "attendance",
        "marks", "exam", "timetable",
        "class", "lecture", "assignment",
        "result", "course", "registration",
        "syllabus", "professor", "semester",
        "grading", "paper"
    ],

    "Other": []
}


def normalize_text(message):
    text = message.lower()

    text = re.sub(
        r"[^a-z0-9\s-]",
        " ",
        text
    )

    text = re.sub(
        r"\s+",
        " ",
        text
    ).strip()

    return text


def classify_complaint(message):
    text = normalize_text(message)

    scores = {}

    for department, keywords in DEPARTMENTS.items():
        score = 0

        for keyword in keywords:
            keyword = keyword.lower()

            if " " in keyword:
                if keyword in text:
                    score += 3
            else:
                pattern = (
                    r"\b"
                    + re.escape(keyword)
                    + r"\b"
                )

                if re.search(pattern, text):
                    score += 2

        scores[department] = score

    # Find the department with the highest score
    best_department = max(
        scores,
        key=scores.get
    )

    best_score = scores[best_department]

    # No matching keyword
    if best_score == 0:
        return "Other", 0.30, scores

    # Find second highest score
    sorted_scores = sorted(
        scores.values(),
        reverse=True
    )

    second_score = (
        sorted_scores[1]
        if len(sorted_scores) > 1
        else 0
    )

    # Confidence calculation
    confidence = 0.50 + min(
        best_score * 0.08,
        0.40
    )

    # Reduce confidence if departments are tied
    if best_score == second_score:
        confidence = 0.48

    confidence = min(
        confidence,
        0.95
    )

    return (
        best_department,
        round(confidence, 2),
        scores
    )