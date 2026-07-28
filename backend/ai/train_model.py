import os
import joblib
import pandas as pd

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)

from xgboost import XGBClassifier

# ==========================================================
# Paths
# ==========================================================

CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
BACKEND_DIR = os.path.dirname(CURRENT_DIR)

RAW_DATA = os.path.join(
    BACKEND_DIR,
    "data",
    "raw",
    "Final_data.csv"
)

MODELS_DIR = os.path.join(BACKEND_DIR, "models")

os.makedirs(MODELS_DIR, exist_ok=True)

# ==========================================================
# Load Dataset
# ==========================================================

print("Loading Dataset...")

df = pd.read_csv(RAW_DATA)

print(df.shape)

# ==========================================================
# Remove unwanted column
# ==========================================================

if "Unnamed: 0" in df.columns:
    df.drop(columns=["Unnamed: 0"], inplace=True)

# ==========================================================
# Handle Missing Values
# ==========================================================

df["Deaths"] = df["Deaths"].fillna(0)

numeric_cols = [
    "Cases",
    "Deaths",
    "day",
    "mon",
    "year",
    "Latitude",
    "Longitude",
    "preci",
    "LAI",
    "Temp"
]

for col in numeric_cols:
    df[col] = pd.to_numeric(df[col], errors="coerce")
    df[col] = df[col].fillna(df[col].median())

# ==========================================================
# Encode Categorical Columns
# ==========================================================

categorical = [
    "week_of_outbreak",
    "state_ut",
    "district"
]

for col in categorical:

    encoder = LabelEncoder()

    df[col] = encoder.fit_transform(df[col].astype(str))

    joblib.dump(
        encoder,
        os.path.join(MODELS_DIR, f"{col}_encoder.pkl")
    )

# ==========================================================
# Encode Target
# ==========================================================
# Keep diseases with at least 5 samples
counts = df["Disease"].value_counts()

valid_diseases = counts[counts >= 5].index

df = df[df["Disease"].isin(valid_diseases)].copy()

print("Remaining Diseases:", len(valid_diseases))
print("Dataset Shape:", df.shape)

label_encoder = LabelEncoder()

df["Disease"] = label_encoder.fit_transform(df["Disease"])

joblib.dump(
    label_encoder,
    os.path.join(MODELS_DIR, "label_encoder.pkl")
)

# ==========================================================
# Features
# ==========================================================

X = df[
    [
        "week_of_outbreak",
        "state_ut",
        "district",
        "Cases",
        "Deaths",
        "day",
        "mon",
        "year",
        "preci",
        "LAI",
        "Temp"
    ]
]

y = df["Disease"]

# ==========================================================
# Scale Features
# ==========================================================

scaler = StandardScaler()

X_scaled = scaler.fit_transform(X)

joblib.dump(
    scaler,
    os.path.join(MODELS_DIR, "scaler.pkl")
)

# ==========================================================
# Train Test Split
# ==========================================================

X_train, X_test, y_train, y_test = train_test_split(
    X_scaled,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

# ==========================================================
# XGBoost Model
# ==========================================================

print("\nTraining Model...")

model = XGBClassifier(
    n_estimators=300,
    learning_rate=0.05,
    max_depth=8,
    subsample=0.8,
    colsample_bytree=0.8,
    random_state=42,
    eval_metric="mlogloss"
)

model.fit(X_train, y_train)

# ==========================================================
# Prediction
# ==========================================================

pred = model.predict(X_test)

accuracy = accuracy_score(y_test, pred)

print("\n===============================")
print("Accuracy :", round(accuracy * 100, 2), "%")
print("===============================\n")

print(classification_report(y_test, pred))

print("Confusion Matrix\n")

print(confusion_matrix(y_test, pred))

# ==========================================================
# Save Model
# ==========================================================

joblib.dump(
    model,
    os.path.join(MODELS_DIR, "disease_model.pkl")
)

print("\nModel Saved Successfully")

print(os.path.join(MODELS_DIR, "disease_model.pkl"))