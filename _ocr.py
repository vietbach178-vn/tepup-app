import pypdfium2 as pdfium, subprocess, os, sys
pdf = pdfium.PdfDocument("Bàn về tự do.pdf")
N = len(pdf)
os.makedirs("_pages", exist_ok=True)
os.makedirs("_ocr", exist_ok=True)
for i in range(N):
    png = f"_pages/p{i:03d}.png"
    txtbase = f"_ocr/p{i:03d}"
    if os.path.exists(txtbase + ".txt"):
        continue
    img = pdf[i].render(scale=4.0).to_pil().convert("L")  # grayscale helps OCR
    img.save(png)
    subprocess.run(["tesseract", png, txtbase, "-l", "vie", "--psm", "6"],
                   check=True, stderr=subprocess.DEVNULL)
    if i % 10 == 0:
        print("done", i, flush=True)
print("ALL DONE", N, flush=True)
