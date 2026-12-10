
import pymupdf

pdf_path = r"C:\Users\Induk\Downloads\test reports-1.pdf"

pdf = pymupdf.open(pdf_path)
page = pdf[16]

words = page.get_text("words", sort=True)

rows = []

for word in words:
    x, y, text = word[0], word[1], word[4]

    if y < 255 or y > 370 or x < 40:
        continue

    found = False

    for row in rows:
        if abs(row["y"] - y) <= 3:
            row["items"].append((x, text))
            found = True
            break

    if not found:
        rows.append({"y": y, "items": [(x, text)]})


print("\nHB ELECTROPHORESIS EXTRACTION\n")

for row in rows:
    items = sorted(row["items"])

    test = " ".join(
        text for x, text in items if 40 <= x < 140
    )

    flag = " ".join(
        text for x, text in items if 140 <= x < 160
    )

    result = " ".join(
        text for x, text in items if 160 <= x < 300
    )

    unit = " ".join(
        text for x, text in items if 300 <= x < 400
    )

    reference = " ".join(
        text for x, text in items if 400 <= x < 500
    )

    if test.lower() in {"test", "instrument name:"}:
        continue

    if test and result:
        print("Test:", test)
        print("Flag:", flag if flag else "None")
        print("Result:", result)
        print("Unit:", unit)
        print("Reference:", reference)
        print("-" * 40)

pdf.close()
