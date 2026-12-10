
from app.services.medical_extractor import (
    extract_parameters,
    get_status
)

sample_report = """
Hemoglobin
Colorimetric
11.5
g/dL
12.0 - 15.0

Estimated Average Glucose
105.41
mg/dL
Refer Table Below

Glucose Fasting
Hexokinase
82.9
mg/dL
70 - 100

Total Cholesterol
Enzymatic
187
mg/dL
<200

HDL Cholesterol
57
mg/dL
>40

Vitamin B12
ECLIA
236
pg/mL
187 - 883

Vitamin D 25 Hydroxy
ECLIA
15.1
ng/mL
Deficiency : <30 ng/mL
"""

results = extract_parameters(sample_report)

print("\nIMPROVED EXTRACTION RESULTS\n")

for result in results:
    print(result)

print("\nREFERENCE RANGE TESTS\n")

print("110 against 70 - 100:", get_status("110", "70 - 100"))
print("187 against <200:", get_status("187", "<200"))
print("35 against >40:", get_status("35", ">40"))
