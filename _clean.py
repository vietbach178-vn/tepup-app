# -*- coding: utf-8 -*-
"""Làm sạch OCR 'Bàn về tự do' -> paragraphs theo chương."""
import re, json, os

CHAPTERS = [
    (1, "Chương 1 · Lời mở đầu", 16, 44),
    (2, "Chương 2 · Bàn về tự do tư tưởng và tự do thảo luận", 45, 126),
    (3, "Chương 3 · Con người cá nhân như một thành tố của an sinh", 127, 167),
    (4, "Chương 4 · Giới hạn của quyền uy xã hội đối với cá nhân", 168, 206),
    (5, "Chương 5 · Các ứng dụng", 207, 250),
]

HEADER_RE = re.compile(r'^\s*(b[aà]n\s*v[eề]\s*t[uụ]\s*do|john\s*stuart\s*mi+l*\]?|john\s*stuart\s*m[il1]+)\s*$', re.I)
PAGENUM_RE = re.compile(r'^\s*[\dlIi|OẢỔỐĐ]{1,4}\s*$')   # số trang OCR (gồm vài biến thể)
CHTITLE_RE = re.compile(r'^\s*(CHƯƠNG|LỜI MỞ|BÀN VỀ TỰ DO TƯ|CON NGƯỜI|GIỚI HẠN|CÁC ỨNG)', re.I)

# Sửa lỗi OCR hệ thống — bigram an toàn, không đụng từ đúng
SUBS = [
    (r'John Stuart Mi+l*\]?', 'John Stuart Mill'),
    (r'John Stuart M[Il1]{2,}\]?', 'John Stuart Mill'),
    (r'\btỉnh thần\b', 'tinh thần'),
    (r'\btổn tại\b', 'tồn tại'),
    (r'\bquyển\b', 'quyền'),
    (r'\bđiểu\b', 'điều'),
    (r'để tài', 'đề tài'),
    (r'để cập', 'đề cập'),
    (r'để xuất', 'đề xuất'),
    (r'để nghị', 'đề nghị'),
    (r'cẩn phải', 'cần phải'),
    (r'cẩn thiết', 'cần thiết'),
    (r'đôi với', 'đối với'),
    (r'đôi tượng', 'đối tượng'),
    (r'\bhiêm\b', 'hiếm'),
    (r'vấn để', 'vấn đề'),
    (r'tốn hại', 'tổn hại'),
    (r'Tất yêu', 'Tất yếu'),
    (r'\bchúa tế\b', 'chúa tể'),
    (r'\blãnh vực\b', 'lĩnh vực'),
]

# Sửa dropcap đầu chương bị OCR vỡ (chuỗi gốc -> chuỗi đúng)
DROPCAP = {
    1: ('1) ề tài của luận văn này', 'Đề tài của luận văn này'),
    2: ('y vọng là đã qua rồi', 'Hy vọng là đã qua rồi'),
    3: ('T rên đây là lý lẽ', 'Trên đây là lý lẽ'),
    4: ('VỤ ậy thì giới hạn', 'Vậy thì giới hạn'),
    5: ('ác nguyên lý khẳng định ở trên phải', 'Các nguyên lý khẳng định ở trên phải'),
}

def fix(s):
    for pat, rep in SUBS:
        s = re.sub(pat, rep, s)
    s = re.sub(r'[ \t]+', ' ', s).strip()
    return s

def page_lines(idx):
    p = f"_ocr/p{idx:03d}.txt"
    if not os.path.exists(p): return []
    return open(p, encoding='utf-8').read().split('\n')

def build_chapter(num, title, start, end):
    paras = []
    cur = []
    for idx in range(start, end + 1):
        lines = page_lines(idx)
        # bỏ dòng header đầu trang
        while lines and (HEADER_RE.match(lines[0]) or lines[0].strip() == ''):
            lines.pop(0)
        # bỏ số trang cuối trang
        while lines and (PAGENUM_RE.match(lines[-1]) or lines[-1].strip() == ''):
            lines.pop()
        for ln in lines:
            s = ln.strip()
            if s == '':
                if cur:
                    paras.append(' '.join(cur)); cur = []
                continue
            if HEADER_RE.match(s):      # header lọt giữa
                continue
            if CHTITLE_RE.match(s) and idx in (start, start+1):
                continue                 # bỏ tiêu đề chương (đã có heading riêng)
            cur.append(s)
    if cur:
        paras.append(' '.join(cur))
    paras = [fix(p) for p in paras if len(p.strip()) > 1]
    # sửa dropcap đầu chương
    if num in DROPCAP:
        bad, good = DROPCAP[num]
        paras = [p.replace(bad, good) for p in paras]
    # nếu đoạn mở đầu bị OCR cắt giữa câu (không kết bằng . ! ? : "), gộp với đoạn sau
    if len(paras) >= 2 and paras[0] and paras[0].rstrip()[-1] not in '.!?:"”':
        tail = re.sub(r'^[A-ZĐ] ', '', paras[1])   # bỏ chữ dropcap lẻ đầu đoạn sau (vd "C được")
        paras = [paras[0] + ' ' + tail] + paras[2:]
    # gộp đoạn quá ngắn (<25 ký tự, thường là rác/cước chú lẻ) vào đoạn trước
    out = []
    for p in paras:
        if out and len(p) < 25:
            out[-1] = out[-1] + ' ' + p
        else:
            out.append(p)
    return out

book = []
for num, title, s, e in CHAPTERS:
    ps = build_chapter(num, title, s, e)
    book.append({"chapter": num, "title": title, "paras": ps})
    print(f"Ch{num}: {len(ps)} đoạn, {sum(len(x.split()) for x in ps)} từ")

json.dump(book, open('_mill_clean.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print("TOTAL words:", sum(len(x.split()) for ch in book for x in ch['paras']))

# Xuất mảng PARAGRAPHS_MILL: [tiêu đề sách, §heading ch1, đoạn..., §heading ch2, ...]
flat = ["Bàn về tự do"]
for ch in book:
    flat.append("§ " + ch['title'])
    flat.extend(ch['paras'])

def jsstr(s):
    return json.dumps(s, ensure_ascii=False)

with open('_paragraphs_mill.js', 'w', encoding='utf-8') as f:
    f.write("/* PARAGRAPHS_MILL — text thật OCR từ 'Bàn về tự do' (bản dịch Nguyễn Văn Trọng) */\n")
    f.write("const PARAGRAPHS_MILL = [\n")
    for s in flat:
        f.write("  " + jsstr(s) + ",\n")
    f.write("];\n")
print("Wrote _paragraphs_mill.js with", len(flat), "phần tử")
