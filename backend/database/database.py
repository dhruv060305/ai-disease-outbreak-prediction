import sqlite3
import os

# Base directory
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Database path
DATABASE_PATH = os.path.join(BASE_DIR, "disease_prediction.db")


def get_connection():
    conn = sqlite3.connect(DATABASE_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def initialize_database():
    conn = get_connection()
    cursor = conn.cursor()

    # Prediction History
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS predictions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            state TEXT NOT NULL,
            district TEXT NOT NULL,
            predicted_disease TEXT NOT NULL,
            probability REAL,
            risk TEXT,
            expected_cases INTEGER,
            prediction_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # Disease Statistics
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS statistics (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            total_cases INTEGER,
            total_deaths INTEGER,
            active_districts INTEGER,
            diseases_tracked INTEGER,
            model_accuracy REAL,
            last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # Heatmap Data
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS heatmap (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            state TEXT,
            district TEXT,
            disease TEXT,
            latitude REAL,
            longitude REAL,
            probability REAL,
            cases INTEGER,
            risk TEXT
        )
    """)

    conn.commit()
    conn.close()


# --------------------------
# Save Prediction
# --------------------------

def save_prediction(data):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO predictions
        (
            state,
            district,
            predicted_disease,
            probability,
            risk,
            expected_cases
        )
        VALUES (?,?,?,?,?,?)
    """, (
        data["state"],
        data["district"],
        data["predicted_disease"],
        data["probability"],
        data["risk"],
        data["expected_cases"]
    ))

    conn.commit()
    conn.close()


# --------------------------
# Prediction History
# --------------------------

def get_prediction_history():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT *
        FROM predictions
        ORDER BY prediction_date DESC
    """)

    rows = cursor.fetchall()

    conn.close()

    return [dict(row) for row in rows]


# --------------------------
# Statistics
# --------------------------

def save_statistics(stats):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("DELETE FROM statistics")

    cursor.execute("""
        INSERT INTO statistics
        (
            total_cases,
            total_deaths,
            active_districts,
            diseases_tracked,
            model_accuracy
        )
        VALUES (?,?,?,?,?)
    """, (
        stats["total_cases"],
        stats["total_deaths"],
        stats["active_districts"],
        stats["diseases_tracked"],
        stats["model_accuracy"]
    ))

    conn.commit()
    conn.close()


def get_statistics():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT *
        FROM statistics
        LIMIT 1
    """)

    row = cursor.fetchone()

    conn.close()

    if row:
        return dict(row)

    return {}


# --------------------------
# Heatmap
# --------------------------

def save_heatmap(records):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("DELETE FROM heatmap")

    for row in records:
        cursor.execute("""
            INSERT INTO heatmap
            (
                state,
                district,
                disease,
                latitude,
                longitude,
                probability,
                cases,
                risk
            )
            VALUES (?,?,?,?,?,?,?,?)
        """, (
            row["state"],
            row["district"],
            row["disease"],
            row["latitude"],
            row["longitude"],
            row["probability"],
            row["cases"],
            row["risk"]
        ))

    conn.commit()
    conn.close()


def get_heatmap():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM heatmap")

    rows = cursor.fetchall()

    conn.close()

    return [dict(row) for row in rows]


# --------------------------
# Initialize DB
# --------------------------

if __name__ == "__main__":
    initialize_database()
    print("Database created successfully.")