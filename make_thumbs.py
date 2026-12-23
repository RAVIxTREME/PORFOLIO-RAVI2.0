import fitz  # PyMuPDF
from pathlib import Path

folder = Path("public/certificates")

for pdf in sorted(folder.glob("*.pdf")):
    try:
        doc = fitz.open(pdf)
        pix = doc[0].get_pixmap(dpi=150)
        out = folder / f"{pdf.stem}.png"
        pix.save(out)
        doc.close()
        print("done:", out.name)
    except Exception as e:
        print("FAILED:", pdf.name, "->", e)