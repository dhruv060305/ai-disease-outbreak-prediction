import os
import joblib
import pandas as pd

from sklearn.preprocessing import LabelEncoder, StandardScaler

CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
BACKEND_DIR = os.path.dirname(CURRENT_DIR)

MODELS_DIR = os.path.join(BACKEND_DIR, "models")
PROCESSED_DIR = os.path.join(BACKEND_DIR, "data", "processed")
RAW_DIR = os.path.join(BACKEND_DIR, "data", "raw")

os.makedirs(MODELS_DIR, exist_ok=True)
os.makedirs(PROCESSED_DIR, exist_ok=True)
os.makedirs(RAW_DIR, exist_ok=True)

csv_files = [f for f in os.listdir(RAW_DIR) if f.lower().endswith(".csv")]

if len(csv_files) == 0:
    raise FileNotFoundError(
        f"No CSV file found inside:\n{RAW_DIR}\n\n"
        "Copy Final_data.csv into this folder."
    )

DATA_PATH = os.path.join(RAW_DIR, csv_files[0])

print("Using Dataset:", DATA_PATH)

df = pd.read_csv(DATA_PATH)

print(df.head())
print(df.shape)