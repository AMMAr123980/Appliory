"""Fix remaining 3 h1/metaTitle/metaDescription entries in tool-catalog.ts"""

path = 'd:/Projects/Appliory-Guest-Complete-Project-fixed/appliory/lib/tool-catalog.ts'
content = open(path, encoding='utf-8').read()

# ── PDF Page Counter ──  (uses & and – en-dash)
OLD_PDF = 'h1: "PDF Page Counter Online \u2013 Count & Check Pages Instantly",\n    metaTitle: "PDF Page Counter & Summary \u2013 Free Online | Appliory",\n    metaDescription:\n      "Count pages across single or multiple PDF files instantly. Verify submission page limits and extract document summaries locally in your browser with zero uploads.",'
NEW_PDF = 'h1: "PDF Page Counter Online \u2013 Count Pages Free",\n    metaTitle: "PDF Page Counter Online \u2013 Count Pages Free | Appliory",\n    metaDescription:\n      "Count pages in one or multiple PDFs, check page limits and generate a document summary. Free, private, no upload required. Works in your browser.",'

# ── File Size Checker ──  (uses & and – en-dash)
OLD_FS  = 'h1: "Check File Size Online in KB & MB (Instant Validator)",\n    metaTitle: "File Size Checker \u2013 Check KB, MB & Bytes | Appliory",\n    metaDescription:\n      "Check the exact file size of images, PDFs and documents in bytes, KB and MB. Compare files against your custom upload limit privately in your browser. Free, no login.",'
NEW_FS  = 'h1: "Check File Size Online in KB, MB & Bytes \u2013 Free",\n    metaTitle: "File Size Checker Online \u2013 Check KB, MB & Bytes Free | Appliory",\n    metaDescription:\n      "Check the exact size of any image, PDF or document in bytes, KB and MB. Compare against your portal\'s upload limit privately \u2014 no login, no uploads.",'

# ── Image Resizer ──  (uses & and – en-dash)
OLD_IR  = 'h1: "Image Resizer Online \u2013 Resize to Exact Pixels (Passport, ID & Custom)",\n    metaTitle: "Image Resizer \u2013 Custom Pixels & Photo Sizes | Appliory",\n    metaDescription:\n      "Resize JPG, PNG, and WebP images to exact pixel dimensions (600x600 passport, 35x45mm, custom px). Lock aspect ratio and download privately with zero uploads.",'
NEW_IR  = 'h1: "Image Resizer Online \u2013 Resize Photos to Exact Pixels",\n    metaTitle: "Image Resizer Online \u2013 Resize to Exact Pixels Free | Appliory",\n    metaDescription:\n      "Resize JPG, PNG and WebP photos to exact pixel dimensions: 600\u00d7600, 35\u00d745mm, 240\u00d7320, 2\u00d72 inch and custom sizes. Free, private, no uploads.",'

for old, new, name in [(OLD_PDF, NEW_PDF, 'PDF Counter'), (OLD_FS, NEW_FS, 'File Size'), (OLD_IR, NEW_IR, 'Image Resizer')]:
    if old in content:
        content = content.replace(old, new)
        print(f'{name}: replaced OK')
    else:
        print(f'{name}: NOT FOUND - checking...')
        # Try to locate the h1 line to debug
        for slug, kw in [('pdf-page-counter', 'Count & Check'), ('file-size-checker', 'Instant Validator'), ('image-resizer', 'Passport, ID')]:
            idx = content.find(kw)
            if idx != -1:
                print(f'  Found "{kw}" at {idx}: {repr(content[idx-50:idx+100])}')

open(path, 'w', encoding='utf-8').write(content)

# Verify
content2 = open(path, encoding='utf-8').read()
checks = [
    ('PDF Counter h1', 'PDF Page Counter Online \u2013 Count Pages Free'),
    ('File Size h1', 'Check File Size Online in KB, MB & Bytes'),
    ('Image Resizer h1', 'Image Resizer Online \u2013 Resize Photos to Exact Pixels'),
]
for name, s in checks:
    print(f'  {name}: {"OK" if s in content2 else "STILL MISSING"}')
