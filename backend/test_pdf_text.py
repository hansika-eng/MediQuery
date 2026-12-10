
import pymupdf

pdf_path = r"C:\Users\Induk\Downloads\test reports-1.pdf"

pdf = pymupdf.open(pdf_path)

pages_to_inspect = [10, 18]

def get_column(x):
    if 40 <= x < 235:
        return "TEST"
    elif 235 <= x < 340:
        return "RESULT"
    elif 340 <= x < 415:
        return "UNIT"
    elif 415 <= x < 570:
        return "REFERENCE"
    return "OTHER"


for page_number in pages_to_inspect:

    page = pdf[page_number]
    words = page.get_text("words", sort=True)

    print("\n" + "=" * 90)
    print(f"PAGE {page_number + 1}")
    print("=" * 90)

    rows = []

    for word in words:

        x0, y0, x1, y1, text = word[:5]

        if not (230 <= y0 <= 600):
            continue

        column = get_column(x0)

        if column == "OTHER":
            continue

        # Group words belonging to approximately the same row.
        row = None

        for existing_row in rows:
            if abs(existing_row["y"] - y0) <= 2.5:
                row = existing_row
                break

        if row is None:
            row = {
                "y": y0,
                "TEST": [],
                "RESULT": [],
                "UNIT": [],
                "REFERENCE": [],
            }
            rows.append(row)

        row[column].append((x0, text))

    rows.sort(key=lambda item: item["y"])

    for row in rows:

        print(f"\nY: {row['y']:.2f}")

        for column in ["TEST", "RESULT", "UNIT", "REFERENCE"]:

            value = " ".join(
                text for _, text in sorted(row[column])
            )

            if value:
                print(f"{column:10}: {value}")


pdf.close()
