import re


# =========================================================
# 1. MEDICAL TEST NAMES AND RECOGNIZED VARIATIONS
# =========================================================

TEST_NAMES = {
    "Estimated Average Glucose": [
        "estimated average glucose",
        "mean blood glucose",
    ],
    "Glucose Fasting": [
        "glucose fasting",
        "fasting glucose",
        "fasting blood sugar",
    ],
    "Hemoglobin": ["hemoglobin", "haemoglobin"],
    "HbA1c": [
        "hba1c",
        "glycosylated hemoglobin",
        "glycosylated haemoglobin",
    ],
    "ESR": ["erythrocyte sedimentation rate", "esr"],
    "RBC Count": ["rbc count", "red blood cell count"],
    "WBC Count": ["wbc count", "white blood cell count"],
    "Hematocrit": ["hematocrit", "haematocrit", "pcv"],
    "MCV": ["mcv"],
    "MCH": ["mch"],
    "MCHC": ["mchc"],
    "RDW": ["rdw cv", "rdw"],
    "Neutrophils": ["neutrophils"],
    "Lymphocytes": ["lymphocytes"],
    "Eosinophils": ["eosinophils"],
    "Monocytes": ["monocytes"],
    "Basophils": ["basophils"],
    "Platelet Count": ["platelet count", "platelets"],
    "MPV": ["mpv"],
    "Total Cholesterol": ["total cholesterol", "cholesterol"],
    "HDL Cholesterol": ["hdl cholesterol"],
    "LDL Cholesterol": ["direct ldl", "ldl cholesterol"],
    "Triglycerides": ["triglycerides", "triglyceride"],
    "VLDL": ["vldl"],
    "Cholesterol HDL Ratio": ["chol/hdl ratio"],
    "LDL HDL Ratio": ["ldl/hdl ratio"],
    "Vitamin B12": ["vitamin b12", "vitamin - b12"],
    "Vitamin D": [
        "25(oh) vitamin d",
        "vitamin d 25 hydroxy",
        "25 hydroxy vitamin d",
    ],
    "Creatinine": ["creatinine serum", "creatinine"],
    "Blood Urea Nitrogen": ["blood urea nitrogen", "bun"],
    "Blood Urea": ["blood urea", "urea"],
    "Uric Acid": ["uric acid"],
    "Calcium": ["calcium serum", "calcium"],
    "Sodium": ["sodium (na+)", "sodium"],
    "Potassium": ["potassium (k+)", "potassium"],
    "Chloride": ["chloride (cl-)", "chloride"],
    "SGOT": ["sgot/ast", "sgot", "ast"],
    "SGPT": ["sgptuv with p5p", "sgpt/alt", "sgpt", "alt"],
    "TSH": ["thyroid stimulating hormone", "tsh"],
    "T3": ["t3 - triiodothyronine", "triiodothyronine", "total t3"],
    "T4": ["t4 - thyroxine", "thyroxine", "total t4"],
    "Total Protein": ["total protein"],
    "Albumin": ["albumin"],
    "Globulin": ["globulin"],
    "A/G Ratio": ["a/g ratio"],
    "Bilirubin Total": ["total bilirubin", "bilirubin total"],
    "Bilirubin Direct": [
        "conjugated bilirubin",
        "bilirubin direct",
        "direct bilirubin",
    ],
    "Bilirubin Indirect": [
        "unconjugated bilirubin",
        "bilirubin indirect",
        "indirect bilirubin",
    ],
    "Delta Bilirubin": ["delta bilirubin"],
    "Iron": ["iron"],
    "TIBC": [
        "total iron binding capacity (tibc)",
        "total iron binding capacity",
        "tibc",
    ],
    "Transferrin Saturation": ["transferrin saturation"],
    "Microalbumin": [
        "microalbumin (per urine volume)",
        "microalbumin",
    ],
    "Homocysteine": ["homocysteine, serum", "homocysteine"],
    "PSA": [
        "psa-prostate specific antigen, total",
        "prostate specific antigen",
    ],
    "IgE": ["ige"],
    "HIV I & II Ab/Ag with P24 Ag": [
        "hiv i & ii ab/ag with p24 ag",
    ],
    "Serum Lipase": [
    "serum lipase",
    "lipase serum",
    "lipase",
    ],
    "HBsAg": ["hbsag"],
    "Hb A": ["hb a"],
    "Hb A2": ["hb a2"],
    "P2 Peak": ["p2 peak"],
    "P3 Peak": ["p3 peak"],
    "Foetal Hb": ["foetal hb", "fetal hb"],
    "Urine Glucose": ["urine glucose"],
    "Urine Protein": ["urine protein"],
    "Urine Ketone": ["urine ketone"],
    "Bilirubin": ["bilirubin"],
    "Urobilinogen": ["urobilinogen"],
    "Nitrite": ["nitrite"],
    "pH": ["ph"],
    "Specific Gravity": ["specific gravity"],
    "Pus Cells": ["pus cells"],
    "Red Cells": ["red cells"],
    "Epithelial Cells": ["epithelial cells"],
    "Casts": ["casts"],
    "Crystals": ["crystals"],
    "Amorphous Material": ["amorphous material"],
    "T3 - Triiodothyronine": ["t3 - triiodothyronine"],
    "T4 - Thyroxine": ["t4 - thyroxine"],
}


# =========================================================
# 2. REGULAR EXPRESSIONS
# =========================================================

NUMBER_PATTERN = r"-?\d+(?:\.\d+)?"

VALUE_PATTERN = re.compile(
    rf"^[<>≤≥]?\s*{NUMBER_PATTERN}$"
)

RANGE_PATTERN = re.compile(
    rf"^\s*(?:"
    rf"[<>≤≥]\s*{NUMBER_PATTERN}"
    rf"|"
    rf"{NUMBER_PATTERN}\s*[-–]\s*{NUMBER_PATTERN}"
    rf")\s*$"
)

RESULT_VALUE_PATTERN = re.compile(
    rf"^(?:(?P<flag>[HL])\s+)?"
    rf"(?P<value>"
    rf"[<>≤≥]?\s*{NUMBER_PATTERN}"
    rf"|non\s+reactive"
    rf"|reactive"
    rf"|positive"
    rf"|negative"
    rf"|present(?:\s*\(\+\))?"
    rf"|absent"
    rf"|clear"
    rf"|nil"
    rf"|pale yellow"
    rf")(?=\s|$)",
    re.IGNORECASE,
)

RANGE_SEARCH_PATTERN = re.compile(
    rf"(?<![\w.])"
    rf"(?:"
    rf"[<>≤≥]\s*{NUMBER_PATTERN}"
    rf"|"
    rf"{NUMBER_PATTERN}\s*[-–]\s*{NUMBER_PATTERN}"
    rf")"
)


# =========================================================
# 3. HEADER FIELD LABELS
# =========================================================

HEADER_LABELS = [
    "Registration on",
    "Collected at",
    "Collected on",
    "Sample Type",
    "Approved on",
    "Printed On",
    "Process At",
    "Patient Name",
    "Client Name",
    "Date of Birth",
    "Passport No",
    "Sex/Age",
    "Reference ID",
    "Ref. Id",
    "Ref. By",
    "Lab Id",
    "Location",
    "Status",
    "DOB",
    "Name",
]

SECTION_LABELS = [
    "Patient Information",
    "Sample Information",
    "Client/Location Information",
    "Laboratory Information",
]


# =========================================================
# 4. BASIC HELPERS
# =========================================================

def normalize(text):
    """Normalize text for matching."""
    return re.sub(r"\s+", " ", str(text).lower().strip())


def is_number(value):
    if not value:
        return False
    return bool(VALUE_PATTERN.fullmatch(value.strip()))


def is_reference_range(value):
    if not value:
        return False
    return bool(RANGE_PATTERN.fullmatch(value.strip()))


def clean_header_value(value):
    """Clean an extracted header value."""

    if not value:
        return None

    value = re.sub(r"\s+", " ", value).strip()
    value = value.strip(" :|\t-")

    if not value:
        return None

    if value.lower() in {
        item.lower() for item in SECTION_LABELS
    }:
        return None

    return value


# =========================================================
# 5. RESULT STATUS
# =========================================================


def get_status(value, reference_range):
    """
    Determine whether a result matches its laboratory reference.

    Supports numerical ranges, comparison limits,
    and qualitative results.
    """

    if value is None or reference_range is None:
        return "Unknown"

    value = str(value).strip()
    reference_range = str(reference_range).strip()

    if not value or not reference_range:
        return "Unknown"

    # -----------------------------------------
    # QUALITATIVE RESULTS
    # Example: Present (+), Absent, Nil
    # -----------------------------------------

    qualitative_normal = {
        "absent",
        "nil",
        "negative",
        "non reactive",
        "clear",
    }

    qualitative_abnormal = {
        "present",
        "present (+)",
        "positive",
        "reactive",
    }

    result = normalize(value)
    reference = normalize(reference_range)

    if result == reference:
        return "Within range"

    if (
        result in qualitative_normal
        and reference in qualitative_normal
    ):
        return "Within range"

    if (
        result in qualitative_abnormal
        and reference in qualitative_normal
    ):
        return "Outside range"

    # -----------------------------------------
    # NUMERICAL RESULTS
    # -----------------------------------------

    numeric_match = re.fullmatch(
        NUMBER_PATTERN,
        value
    )

    if not numeric_match:
        return "Unknown"

    try:
        result_number = float(value)

        # Extract a numerical interval.
        range_match = re.fullmatch(
            rf"\s*({NUMBER_PATTERN})\s*[-–]\s*"
            rf"({NUMBER_PATTERN})\s*",
            reference_range
        )

        if range_match:
            lower = float(range_match.group(1))
            upper = float(range_match.group(2))

            return (
                "Within range"
                if lower <= result_number <= upper
                else "Outside range"
            )

        # Extract comparison limits.
        limit_match = re.search(
            rf"([<>≤≥])\s*({NUMBER_PATTERN})",
            reference_range
        )

        if limit_match:
            operator = limit_match.group(1)
            limit = float(limit_match.group(2))

            if operator == "<":
                valid = result_number < limit
            elif operator == ">":
                valid = result_number > limit
            elif operator == "≤":
                valid = result_number <= limit
            else:
                valid = result_number >= limit

            return (
                "Within range"
                if valid
                else "Outside range"
            )

    except (ValueError, TypeError):
        pass

    return "Unknown"


# =========================================================
# 6. TEST NAME EXTRACTION
# =========================================================

def get_test_aliases():
    """Return aliases sorted by length to prefer specific names."""

    aliases = [
        (test_name, normalize(alias))
        for test_name, names in TEST_NAMES.items()
        for alias in names
    ]

    return sorted(
        aliases,
        key=lambda item: len(item[1]),
        reverse=True,
    )


TEST_ALIASES = get_test_aliases()


def find_test_name(line):
    """
    Find a recognized test name at the beginning of a line.

    Returns:
        (canonical_test_name, matched_alias)
    """

    normalized_line = normalize(line)

    for test_name, alias in TEST_ALIASES:
        if (
            normalized_line == alias
            or normalized_line.startswith(alias + " ")
        ):
            return test_name, alias

    return None, None


# =========================================================
# 7. PARSE RESULT FROM A TABLE ROW
# =========================================================


def parse_result_row(line, test_name, alias):
    normalized_line = re.sub(
        r"\s+",
        " ",
        line
    ).strip()

    remainder = normalized_line[len(alias):].strip()

    result_match = RESULT_VALUE_PATTERN.match(remainder)

    if not result_match:
        return None

    value = result_match.group("value").strip()
    flag = result_match.group("flag")

    tail = remainder[result_match.end():].strip()

    unit = None
    reference_range = None

    range_match = RANGE_SEARCH_PATTERN.search(tail)

    if range_match:

        category_match = re.search(
            r"\b("
            r"deficiency|insufficiency|sufficiency|toxicity|"
            r"diabetes|pre-diabetes|non-diabetes|poor control|"
            r"good control|borderline high|very high|optimal|"
            r"children|adult|desirable|normal|high|low"
            r")\s*:",
            tail,
            re.IGNORECASE
        )

        if category_match:
            unit = tail[:category_match.start()].strip()
            reference_range = tail[
                category_match.start():range_match.end()
            ].strip()
        else:
            unit = tail[:range_match.start()].strip()
            reference_range = range_match.group().strip()

        unit = unit.strip(" :-–") or None

    else:
        # Handle qualitative reference values such as Absent.
        qualitative_match = re.search(
            r"\b(absent|nil|negative|non reactive|"
            r"non-reactive|normal|present|positive)\s*$",
            tail,
            re.IGNORECASE
        )

        if qualitative_match:
            reference_range = qualitative_match.group().strip()
            unit = tail[:qualitative_match.start()].strip()
            unit = unit.strip(" :-–") or None
        elif tail:
            unit = tail.strip(" :-–") or None

    # Handle category-based numerical ranges.
    status_reference = reference_range

    if reference_range:
        category_match = re.search(
            r"(?:deficiency|insufficiency|sufficiency|"
            r"toxicity|desirable|normal|optimal)\s*:\s*",
            reference_range,
            re.IGNORECASE
        )

        if category_match:
            status_reference = reference_range[
                category_match.end():
            ].strip()

    status = get_status(value, status_reference)

    numeric_value = None

    if re.fullmatch(NUMBER_PATTERN, value):
        numeric_value = float(value)

    return {
        "test_name": test_name,
        "value": value,
        "numeric_value": numeric_value,
        "unit": unit,
        "flag": flag,
        "reference_range": reference_range,
        "status": status,
    }


# =========================================================
# 8. MEDICAL PARAMETER EXTRACTION
# =========================================================

def extract_parameters(extracted_text):
    """
    Extract recognized medical parameters from text-based
    laboratory table rows.

    Rejects ordinary sentences and lines that do not contain
    a valid result immediately after a recognized test name.
    """

    lines = [
        re.sub(r"\s+", " ", line).strip()
        for line in extracted_text.splitlines()
        if line.strip()
    ]

    results = []

    for line in lines:

        # Ignore long paragraph-like lines.
        if len(line.split()) > 30:
            continue

        test_name, alias = find_test_name(line)

        if not test_name:
            continue

        parameter = parse_result_row(
            line,
            test_name,
            alias,
        )

        if not parameter:
            continue

        # A valid result must be numeric or a recognized
        # qualitative laboratory result.
        value = parameter["value"].strip().lower()

        valid_qualitative_results = {
            "reactive",
            "non reactive",
            "positive",
            "negative",
            "present",
            "present (+)",
            "absent",
            "clear",
            "nil",
            "pale yellow",
        }

        if not (
            parameter["numeric_value"] is not None
            or value in valid_qualitative_results
        ):
            continue

        # Reject obvious sentence fragments.
        if parameter["unit"] and len(parameter["unit"].split()) > 5:
            continue

        results.append(parameter)

    return results

# =========================================================
# 9. HEADER FIELD EXTRACTION
# =========================================================

def get_header_field(extracted_text, label):
    """
    Extract a labelled value from the PDF header.

    Supports multiple labelled fields on the same line.
    """

    labels = sorted(
        HEADER_LABELS,
        key=len,
        reverse=True,
    )

    if label.lower() == "name":
        label_pattern = r"(?<!Patient )(?<!Client )Name"
    else:
        label_pattern = re.escape(label)

    other_labels = []

    for item in labels:

        if item.lower() == label.lower():
            continue

        if item.lower() == "name":
            other_labels.append(
                r"(?<!Patient )(?<!Client )Name"
            )
        else:
            other_labels.append(re.escape(item))

    other_labels.extend(
        re.escape(item)
        for item in SECTION_LABELS
    )

    boundary_pattern = "|".join(other_labels)

    pattern = (
        r"(?<![A-Za-z])"
        + label_pattern
        + r"\s*:\s*"
        + r"(.*?)"
        + r"(?=\s+(?:"
        + boundary_pattern
        + r")\s*:|[\r\n]|$)"
    )

    match = re.search(
        pattern,
        extracted_text,
        flags=re.IGNORECASE | re.DOTALL,
    )

    if not match:
        return None

    return clean_header_value(match.group(1))


# =========================================================
# 10. PATIENT NAME VALIDATION
# =========================================================

def validate_patient_name(name):
    """
    Reject obvious equipment names and section headings.

    This does not prove that a name belongs to a real person.
    """

    if not name:
        return None

    name = clean_header_value(name)

    if not name:
        return None

    invalid_phrases = [
        "haemoglobin testing system",
        "hemoglobin testing system",
        "biorad variant",
        "bio-rad variant",
        "testing system",
        "analyser",
        "analyzer",
        "equipment",
        "machine",
        "patient information",
        "sample information",
        "client/location information",
    ]

    lowered = name.lower()

    if any(
        phrase in lowered
        for phrase in invalid_phrases
    ):
        return None

    if re.search(r"\d", name):
        return None

    return name


# =========================================================
# 11. SEX, AGE AND DATE OF BIRTH
# =========================================================

def extract_sex_age_dob(sex_age_text):

    sex = None
    age = None
    date_of_birth = None

    if not sex_age_text:
        return sex, age, date_of_birth

    sex_match = re.search(
        r"\b(Male|Female|Other)\b",
        sex_age_text,
        re.IGNORECASE,
    )

    age_match = re.search(
        r"\b(\d{1,3})\s*(?:Y|Years?|Yr)\b",
        sex_age_text,
        re.IGNORECASE,
    )

    dob_match = re.search(
        r"\b\d{1,2}[-/ ]"
        r"(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec"
        r"|\d{1,2})[-/ ]\d{2,4}\b",
        sex_age_text,
        re.IGNORECASE,
    )

    if sex_match:
        sex = sex_match.group(1).capitalize()

    if age_match:
        extracted_age = int(age_match.group(1))

        if 0 <= extracted_age <= 120:
            age = extracted_age

    if dob_match:
        date_of_birth = dob_match.group(0)

    return sex, age, date_of_birth


# =========================================================
# 12. LABORATORY NAME EXTRACTION
# =========================================================

def extract_laboratory_name(extracted_text):
    """
    Identify a laboratory name without using patient
    or equipment information as the laboratory name.
    """

    header_text = extracted_text[:5000]

    if re.search(
        r"\bSterling\s+Accuris\b",
        header_text,
        re.IGNORECASE,
    ):
        return "Sterling Accuris"

    header_lines = [
        line.strip()
        for line in header_text.splitlines()
        if line.strip()
    ]

    for line in header_lines:

        if not re.search(
            r"\b(pathology|diagnostic|laboratory|hospital|clinic|labs)\b",
            line,
            re.IGNORECASE,
        ):
            continue

        if re.search(
            r"\b(report|test report|patient information|"
            r"sample information|client/location information|"
            r"haemoglobin testing system|hemoglobin testing system)\b",
            line,
            re.IGNORECASE,
        ):
            continue

        return line[:150]

    return None


# =========================================================
# 13. COMPLETE PATIENT AND REPORT HEADER EXTRACTION
# =========================================================

def extract_header_information(extracted_text):
    """
    Extract patient, laboratory, sample and report information.

    Missing information remains None.
    The extractor does not invent patient details.
    """

    patient_name = get_header_field(
        extracted_text,
        "Patient Name",
    )

    if not patient_name:
        patient_name = get_header_field(
            extracted_text,
            "Name",
        )

    patient_name = validate_patient_name(patient_name)

    sex_age = get_header_field(
        extracted_text,
        "Sex/Age",
    )

    sex, age, date_of_birth = extract_sex_age_dob(
        sex_age
    )

    if not date_of_birth:
        date_of_birth = (
            get_header_field(extracted_text, "Date of Birth")
            or get_header_field(extracted_text, "DOB")
        )

    laboratory_name = extract_laboratory_name(
        extracted_text
    )

    return {
        "patient": {
            "name": patient_name,
            "sex": sex,
            "age_years": age,
            "date_of_birth": date_of_birth,
            "passport_number": get_header_field(
                extracted_text,
                "Passport No",
            ),
            "reference_id": (
                get_header_field(extracted_text, "Reference ID")
                or get_header_field(extracted_text, "Ref. Id")
            ),
            "referred_by": get_header_field(
                extracted_text,
                "Ref. By",
            ),
        },

        "laboratory": {
            "name": laboratory_name,
            "client_name": get_header_field(
                extracted_text,
                "Client Name",
            ),
            "location": get_header_field(
                extracted_text,
                "Location",
            ),
            "lab_id": get_header_field(
                extracted_text,
                "Lab Id",
            ),
        },

        "sample": {
            "collected_at": get_header_field(
                extracted_text,
                "Collected at",
            ),
            "collected_on": get_header_field(
                extracted_text,
                "Collected on",
            ),
            "sample_type": get_header_field(
                extracted_text,
                "Sample Type",
            ),
        },

        "report": {
            "registration_on": get_header_field(
                extracted_text,
                "Registration on",
            ),
            "approved_on": get_header_field(
                extracted_text,
                "Approved on",
            ),
            "status": get_header_field(
                extracted_text,
                "Status",
            ),
            "printed_on": get_header_field(
                extracted_text,
                "Printed On",
            ),
            "processed_at": get_header_field(
                extracted_text,
                "Process At",
            ),
        },
    }

# =========================================================
# 14. COORDINATE-BASED PDF EXTRACTION
# =========================================================

def group_words_into_rows(words, tolerance=4):
    """
    Group words belonging to the same visual PDF row.
    """

    rows = []

    sorted_words = sorted(
        words,
        key=lambda word: word[1]
    )

    for x, y, text in sorted_words:

        matched_row = None

        for row in rows:
            if abs(row["y"] - y) <= tolerance:
                matched_row = row
                break

        if matched_row:

            matched_row["items"].append((x, text))

            # Update the average Y coordinate.
            count = len(matched_row["items"])

            matched_row["y"] = (
                (matched_row["y"] * (count - 1)) + y
            ) / count

        else:

            rows.append({
                "y": y,
                "items": [(x, text)]
            })

    return sorted(
        rows,
        key=lambda row: row["y"]
    )


def get_column_text(items, start, end):
    """Get text from a particular X-coordinate range."""

    selected = [
        (x, text)
        for x, text in items
        if start <= x < end
    ]

    selected.sort(key=lambda item: item[0])

    return " ".join(text for x, text in selected).strip()


def make_parameter(
    test_name,
    value,
    unit=None,
    flag=None,
    reference_range=None
):
    """Create a medical parameter using the existing data format."""

    value = str(value).strip()

    numeric_value = None

    if re.fullmatch(NUMBER_PATTERN, value):
        numeric_value = float(value)

    return {
        "test_name": test_name,
        "value": value,
        "numeric_value": numeric_value,
        "unit": unit,
        "flag": flag,
        "reference_range": reference_range,
        "status": get_status(value, reference_range)
    }


# =========================================================
# 15. PAGE 1 - CBC EXTRACTION
# =========================================================

CBC_DIFFERENTIAL_TESTS = {
    "Neutrophils",
    "Lymphocytes",
    "Eosinophils",
    "Monocytes",
    "Basophils"
}


CBC_HANDLED_TESTS = {
    "Hemoglobin",
    "RBC Count",
    "Hematocrit",
    "MCV",
    "MCH",
    "MCHC",
    "RDW",
    "WBC Count",
    "Neutrophils",
    "Lymphocytes",
    "Eosinophils",
    "Monocytes",
    "Basophils",
    "Platelet Count"
}


def extract_cbc_page(page):

    words = [
        (word[0], word[1], word[4])
        for word in page.get_text("words", sort=True)
        if 250 <= word[1] <= 530
        and word[0] >= 40
    ]

    rows = group_words_into_rows(words)

    parameters = []

    for row in rows:

        items = row["items"]

        test = get_column_text(items, 40, 130)

        if not test:
            continue

        if test.lower() in {
            "test",
            "total wbc and differential",
            "total wbc and differential count",
            "differential count"
        }:
            continue

        result = get_column_text(items, 190, 235)
        flag = get_column_text(items, 180, 190)
        unit = get_column_text(items, 235, 255)

        # Differential count has two separate result columns.
        if test in CBC_DIFFERENTIAL_TESTS:

            percentage_reference = get_column_text(
                items, 255, 320
            )

            absolute_result = get_column_text(
                items, 350, 403
            )

            absolute_unit = get_column_text(
                items, 403, 435
            )

            absolute_reference = get_column_text(
                items, 438, 490
            )

            parameter = make_parameter(
                test_name=(
                    "RDW"
                    if test.strip().lower() == "rdw cv"
                    else test
                ),
                value=result,
                unit=unit,
                reference_range=percentage_reference
            )

            if absolute_result:

                parameter["absolute_count"] = {
                    "value": absolute_result,
                    "numeric_value": (
                        float(absolute_result)
                        if re.fullmatch(
                            NUMBER_PATTERN,
                            absolute_result
                        )
                        else None
                    ),
                    "unit": absolute_unit or None,
                    "reference_range": absolute_reference or None,
                    "status": get_status(
                        absolute_result,
                        absolute_reference
                    )
                }

            parameters.append(parameter)

        else:

            reference = get_column_text(
                items, 350, 415
            )

            # Remove the flag from the numerical result.
            parameter = make_parameter(
                test_name=test,
                value=result,
                unit=unit,
                flag=flag or None,
                reference_range=reference
            )

            if parameter["value"]:
                parameters.append(parameter)

    return parameters


# =========================================================
# 16. PAGE 5 - HbA1c EXTRACTION
# =========================================================

def extract_hba1c_page(page):

    words = [
        (word[0], word[1], word[4])
        for word in page.get_text("words", sort=True)
        if 240 <= word[1] <= 400
        and word[0] >= 40
    ]

    rows = group_words_into_rows(
        words,
        tolerance=3
    )

    parameters = []

    reference_information = []

    for row in rows:

        items = row["items"]

        test = get_column_text(items, 40, 180)

        flag = get_column_text(items, 235, 252)

        result = get_column_text(items, 252, 340)

        unit = get_column_text(items, 340, 420)

        if test.lower() == "test":
            continue

        if test.lower().startswith("high performance"):
            continue

        if test.lower() == "calculated":
            continue

        if test and result:

            if test.lower() == "hba1c":
                canonical_name = "HbA1c"
            elif test.lower() == "mean blood glucose":
                canonical_name = "Estimated Average Glucose"
            else:
                continue

            parameter = make_parameter(
                test_name=canonical_name,
                value=result,
                unit=unit,
                flag=flag or None
            )

            parameters.append(parameter)

        # Preserve the categorical reference information separately.
        reference_text = get_column_text(
            items, 420, 560
        )

        if reference_text:
            reference_information.append(reference_text)

    for parameter in parameters:

        if parameter["test_name"] == "HbA1c":
            parameter["reference_information"] = (
                " ".join(reference_information)
            )

    return parameters


# =========================================================
# 17. PAGE 17 - Hb ELECTROPHORESIS EXTRACTION
# =========================================================

def extract_electrophoresis_page(page):

    words = [
        (word[0], word[1], word[4])
        for word in page.get_text("words", sort=True)
        if 255 <= word[1] <= 370
        and word[0] >= 40
    ]

    rows = group_words_into_rows(
        words,
        tolerance=3
    )

    parameters = []
    interpretations = []

    for row in rows:

        items = row["items"]

        test = get_column_text(items, 40, 140)

        flag = get_column_text(items, 140, 160)

        result = get_column_text(items, 160, 300)

        unit = get_column_text(items, 300, 400)

        reference = get_column_text(items, 400, 500)

        if not test:
            continue

        if test.lower() == "test":
            continue

        if test.lower() == "interpretation":

            interpretation = get_column_text(
                items, 160, 560
            )

            if interpretation:
                interpretations.append(interpretation)

            continue

        if test in {
            "Hb A",
            "Hb A2",
            "P2 Peak",
            "P3 Peak",
            "Foetal Hb"
        } and result:

            parameter = make_parameter(
                test_name=test,
                value=result,
                unit=unit,
                flag=flag or None,
                reference_range=reference or None
            )

            parameters.append(parameter)

    return parameters, interpretations


# =========================================================
# 18. COMPLETE PDF PARAMETER EXTRACTION
# =========================================================

def extract_parameters_from_pdf(pdf, extracted_text):
    """
    Combine normal text extraction with coordinate extraction.

    Special pages:
        Page 1  - CBC
        Page 5  - HbA1c
        Page 17 - Hb Electrophoresis

    Other pages continue using the existing text extractor.
    """

    parameters = []
    interpretations = []

    # Test names already handled by coordinate extraction.
    special_test_names = {
        0: CBC_HANDLED_TESTS,

        4: {
            "HbA1c",
            "Estimated Average Glucose"
        },

        16: {
            "Hb A",
            "Hb A2",
            "P2 Peak",
            "P3 Peak",
            "Foetal Hb"
        }
    }

    # Extract normal text-based results page by page.
    for page_number, page in enumerate(pdf):

        page_text = page.get_text(
            "text",
            sort=True
        )

        page_parameters = extract_parameters(
            page_text
        )

        handled_names = special_test_names.get(
            page_number,
            set()
        )

        for parameter in page_parameters:

            if parameter["test_name"] not in handled_names:
                parameters.append(parameter)

    # Special Page 1: CBC
    if len(pdf) >= 1:

        parameters.extend(
            extract_cbc_page(pdf[0])
        )

    # Special Page 5: HbA1c
    if len(pdf) >= 5:

        parameters.extend(
            extract_hba1c_page(pdf[4])
        )

    # Special Page 17: Hb Electrophoresis
    if len(pdf) >= 17:

        page_parameters, page_interpretations = (
            extract_electrophoresis_page(pdf[16])
        )

        parameters.extend(page_parameters)

        interpretations.extend(page_interpretations)

    return {
        "parameters": parameters,
        "interpretations": interpretations
    }

