
from app.services.medical_explanations import get_explanation

test_names = [
    "Hemoglobin",
    "ESR",
    "HbA1c",
    "Creatinine",
    "Vitamin D",
    "TSH"
]

for name in test_names:
    print(f"\n{name}:")
    print(get_explanation(name))
