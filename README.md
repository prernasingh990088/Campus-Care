
# Hinglish Complaint Router

A multilingual campus complaint management system.

## Project Overview

This project automatically classifies student complaints written in Hinglish, English and Romanised Punjabi.

It identifies the correct department, extracts location details, detects urgency and generates a complaint ticket.

## Features

- Hinglish complaint classification
- English language support
- Romanised Punjabi support
- Department detection
- Block, floor and room extraction
- Urgency detection
- Confidence score
- Human review queue
- Automatic ticket generation
- Complaint dashboard
- SQLite database
- Processing latency reporting

## Departments

1. Plumbing
2. Electrical
3. Wi-Fi
4. Mess
5. Academic
6. Other

## Technologies Used

- Python
- Flask
- HTML
- CSS
- JavaScript
- SQLite

## Project Structure

```text
Hinglish complaint Router/
│
├── backend/
├── frontend/
├── static/
├── data/
├── venv/
├── requirements.txt
└── README.md
```

## Installation

Install the required packages:

```bash
pip install -r requirements.txt
```

## Run Project

```bash
python -m backend.app
```

## Open Website

http://127.0.0.1:5000

## Database

SQLite automatically stores complaint records in:

data/complaints.db

## Project Purpose

To reduce manual complaint sorting and improve campus complaint management through multilingual automated routing.
