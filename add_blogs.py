"""Add 4 new blog posts to blog.ts"""

path = 'd:/Projects/Appliory-Guest-Complete-Project-fixed/appliory/lib/blog.ts'
content = open(path, encoding='utf-8').read()

# Insert the 4 new articles before the closing ];
new_articles = '''
  {
    slug: "how-to-convert-pdf-table-to-excel",
    title: "How to Convert a PDF Table to Excel Online Free",
    metaTitle: "How to Convert PDF Table to Excel Online Free | Appliory",
    metaDescription:
      "Step-by-step guide to convert PDF tables to Excel XLSX or CSV online. Works for payroll PDFs, bank statements and data tables. Free, private, no upload required.",
    category: "PDF Tools",
    tag: "PDF \u00b7 Excel \u00b7 Spreadsheet",
    date: "2026-11-28",
    readTime: "5 min read",
    intro:
      "Extracting a table from a PDF into Excel is one of the most common document tasks in professional and academic work. This guide explains how to do it online for free using Appliory\u2019s PDF to Excel Converter, what types of PDFs work, and what to expect from the output.",
    keywords: [
      "convert pdf table to excel",
      "pdf table to excel",
      "export pdf table to excel",
      "convert pdf tables to excel",
      "how to convert pdf table to excel",
      "pdf to excel online free",
      "pdf to xlsx free",
      "extract table from pdf to excel",
      "pdf to excel converter",
      "bank statement pdf to excel",
      "payroll pdf to excel",
      "pdf to spreadsheet free",
      "convert pdf to excel without losing formatting",
    ],
    sections: [
      {
        heading: "Text-Based PDFs vs Scanned PDFs",
        body: "Before converting, identify your PDF type. A text-based PDF contains selectable, copyable text \u2014 these work with Appliory\u2019s converter. A scanned PDF is essentially an image of a document with no selectable text layer. Scanned PDFs cannot be converted without OCR (Optical Character Recognition) software. To test: open your PDF, try to click and select a word. If you can highlight individual characters, it is text-based and ready to convert.",
      },
      {
        heading: "How to Convert a PDF Table to Excel \u2014 Step by Step",
        body: "Go to appliory.tech/tools/pdf-to-excel. Upload your PDF by clicking the upload area or dragging the file in. Appliory reads the text content of your PDF locally in your browser and identifies table structures. Select Excel XLSX or CSV as your output format. Click Convert and download your file. The entire process runs in your browser \u2014 your PDF is never sent to a server.",
      },
      {
        heading: "Payroll and Bank Statement Conversion",
        body: "Payroll PDFs and bank statement PDFs are common use cases. These documents typically contain structured tabular data: dates, amounts, descriptions and reference numbers. Appliory\u2019s converter extracts rows and columns and writes them to an XLSX file. Important: some payroll and bank PDFs use font tricks or non-standard table structures that may not extract perfectly. Always review your output file before using it.",
      },
      {
        heading: "Preserving Leading Zeros in Excel",
        body: "A common problem when converting employee IDs, account numbers or reference codes is that Excel removes leading zeros (e.g., 00123 becomes 123). Appliory\u2019s export preserves leading zeros by formatting those cells as text. If you open the XLSX in Excel and still see the numbers drop zeros, right-click the column, choose Format Cells, and set the format to Text before pasting data.",
      },
      {
        heading: "Multi-Page Tables",
        body: "If your table spans multiple PDF pages, Appliory attempts to merge the rows into a single continuous table in the output. The result depends on how consistently the PDF is formatted. Tables with headers repeated on each page may show duplicate header rows in the output \u2014 these can be deleted manually in Excel after conversion.",
      },
      {
        heading: "What Cannot Be Converted",
        body: "Scanned PDFs (images of documents) have no text layer and cannot be converted without OCR. Password-protected PDFs cannot be opened without unlocking them first. PDFs with complex merged cells, diagonal text, or graphical tables embedded as images may not extract accurately. For these cases, manual copy-paste or a dedicated OCR application is required.",
      },
    ],
    faqs: [
      [
        "Does this work with scanned PDFs?",
        "No. Scanned PDFs are images and have no selectable text. Appliory\u2019s converter requires a text-based PDF. Try selecting text in your PDF first \u2014 if you cannot highlight individual characters, the PDF is scanned and you will need OCR software.",
      ],
      [
        "What formats can I export to?",
        "Appliory exports to XLSX (Excel) and CSV. XLSX preserves cell formatting and is compatible with Microsoft Excel, Google Sheets and LibreOffice Calc. CSV is a plain-text format suitable for importing into databases or other tools.",
      ],
      [
        "Is my PDF uploaded to a server?",
        "No. All processing runs locally in your browser. Your PDF is never transmitted to Appliory\u2019s servers.",
      ],
      [
        "Why are some columns merged or misaligned in the output?",
        "PDF files do not store tables as structured data \u2014 they store positioned text characters. The converter infers column boundaries from text positions. Complex table layouts with merged cells or irregular spacing may not convert perfectly. Post-conversion cleanup in Excel is sometimes needed.",
      ],
    ],
    relatedTool: {
      label: "PDF to Excel Converter \u2014 Free & Private",
      href: "/tools/pdf-to-excel",
    },
  },
  {
    slug: "how-to-make-passport-photo-online-free",
    title: "How to Make a Passport Photo Online Free",
    metaTitle: "How to Make a Passport Photo Online Free | Appliory",
    metaDescription:
      "Step-by-step guide to making passport and visa photos online free: US 2\u00d72, UK 35\u00d745mm, NADRA Pak-Identity. No upload, no account, 100% private.",
    category: "Image Tools",
    tag: "Passport \u00b7 Visa \u00b7 Photo",
    date: "2026-11-28",
    readTime: "5 min read",
    intro:
      "Passport and visa photos must meet strict dimension and format requirements that vary by country and application type. This guide explains how to create a correctly sized passport photo online for free using Appliory\u2019s Passport Photo Maker, and what specifications to check before submitting.",
    keywords: [
      "how to make passport photo online free",
      "make a passport photo online",
      "free passport size photo maker",
      "passport photo online",
      "passport size photo online free",
      "2x2 passport photo online",
      "35x45mm passport photo online free",
      "45mm x 35mm passport photo online free",
      "passport photo resize online",
      "make passport photo online free",
      "online make passport size photo",
      "passport size photo free",
      "nadra passport photo size",
      "uk passport photo requirements",
      "us passport photo requirements",
      "visa photo maker online free",
    ],
    sections: [
      {
        heading: "Common Passport Photo Sizes by Country",
        body: "Requirements vary significantly by country and program. US DS-160 digital photos require a square format from 600\u00d7600 to 1200\u00d71200 pixels in JPEG under 240KB. The US Diversity Visa (DV Lottery) requires exactly 600\u00d7600 pixels under 240KB. UK digital passport and visa applications require at least 600\u00d7750 pixels (file size 50KB\u201310MB for passports, up to 6MB for visas). Pakistan NADRA Pak-Identity requires exactly 350\u00d7467 pixels under 3MB. For physical prints, the standard 35\u00d745mm format (413\u00d7531 px at 300 DPI) is used in the UK, Schengen countries and many Asian nations. Always verify the specific requirements of your issuing authority before submitting.",
      },
      {
        heading: "How to Use Appliory\u2019s Passport Photo Maker",
        body: "Go to appliory.tech/tools/passport-photo-maker. Click the upload area and select your portrait photo. Choose your preset from the dropdown: US DS-160, US Diversity Visa, UK Digital Passport, UK Visa Digital, Pak-Identity, or 35\u00d745mm Print. Appliory resizes your photo to the exact pixel dimensions and exports it as JPEG. Download your formatted photo. The entire process runs in your browser \u2014 your photo is never uploaded to any server.",
      },
      {
        heading: "What Makes a Good Source Photo",
        body: "Start with the clearest photo possible: taken in good natural or even lighting, against a plain white or light grey background, with your face fully visible and centered, eyes open and looking directly at the camera, with a neutral expression. The better your source photo, the better the formatted output. Appliory resizes and crops your photo to the required dimensions but does not alter facial features, lighting, or background color.",
      },
      {
        heading: "35\u00d745mm vs 2\u00d72 Inch: What Is the Difference?",
        body: "35\u00d745mm is the standard for physical print submissions in the UK, Schengen visa applications, and many Asian countries. At 300 DPI it corresponds to 413\u00d7531 pixels. The 2\u00d72 inch (51\u00d751mm) format is used for US physical passport prints. These two are not interchangeable \u2014 always check which applies to your submission. For digital uploads, pixel dimensions and file size are what matter, not the physical print size.",
      },
      {
        heading: "Important Limitations",
        body: "Appliory\u2019s Passport Photo Maker resizes and reformats pixel dimensions only. It does not automatically crop your face, detect facial landmarks, change background color, or guarantee biometric acceptance. The formatted photo must still meet your authority\u2019s requirements for head framing, eye position, expression, background, and lighting. Always review the output carefully and compare it against your authority\u2019s official sample photos before submitting.",
      },
    ],
    faqs: [
      [
        "What size is a 2\u00d72 passport photo in pixels?",
        "A US 2\u00d72 inch passport photo at 300 DPI is 600\u00d7600 pixels. For the DS-160 digital application, any square from 600\u00d7600 to 1200\u00d71200 pixels is accepted in JPEG format under 240KB.",
      ],
      [
        "What is the NADRA passport photo size in Pakistan?",
        "NADRA Pak-Identity requires exactly 350\u00d7467 pixels in JPEG format with a file size under 3MB. This is different from the 35\u00d745mm physical print standard.",
      ],
      [
        "Is 35\u00d745mm accepted for all countries?",
        "No. 35\u00d745mm is a common physical print size for UK, Schengen and many Asian countries, but it is not universal. US digital applications require a square format. Always check the specific official requirements of your destination country.",
      ],
      [
        "Does Appliory upload my photo?",
        "No. Your photo is processed entirely in your browser using JavaScript. It is never sent to Appliory\u2019s servers.",
      ],
    ],
    relatedTool: {
      label: "Passport Photo Maker \u2014 Free & Private",
      href: "/tools/passport-photo-maker",
    },
  },
  {
    slug: "how-to-compress-image-without-losing-quality",
    title: "How to Compress an Image Without Losing Quality",
    metaTitle: "How to Compress an Image Without Losing Quality | Appliory",
    metaDescription:
      "Practical guide to reducing image file size while keeping acceptable quality. Covers JPEG compression, PNG to JPG conversion, and choosing the right target size.",
    category: "Image Tools",
    tag: "Image Compression \u00b7 Quality",
    date: "2026-11-28",
    readTime: "5 min read",
    intro:
      "Every compression tool involves a trade-off between file size and image quality. No tool can reduce file size to zero without affecting the image. This guide explains how compression works, how to get the best quality at a small file size, and what realistic expectations look like for common use cases.",
    keywords: [
      "compress image without losing quality",
      "how to compress an image",
      "reduce image size without losing quality",
      "compress jpg online free",
      "compress png online",
      "image compression online",
      "reduce photo size in kb",
      "compress image to kb",
      "image compressor online free",
      "best image compressor",
      "compress image for website",
      "compress image for application",
      "reduce image size kb mb",
    ],
    sections: [
      {
        heading: "How Image Compression Works",
        body: "JPEG compression works by reducing the precision of color data in areas where your eye is less sensitive to detail. At high quality settings (above 80%) the reduction is nearly invisible. At very low quality settings (below 30%) compression artifacts appear as blotchy patches around edges and text. PNG compression is lossless \u2014 it encodes the image more efficiently but never discards pixel data, so PNG files cannot be compressed as aggressively as JPEG for the same quality level.",
      },
      {
        heading: "PNG vs JPEG: Which Format Should You Use?",
        body: "If your image has text, sharp lines, diagrams, or transparent areas, PNG preserves them without artifacts. If your image is a photograph (portraits, landscapes, colorful scenes), JPEG achieves much smaller files at similar visual quality. For application portals with strict KB limits, convert PNG photos to JPEG first \u2014 this alone can reduce file size by 60\u201380%. Appliory automatically converts PNG to JPEG when compressing to KB targets.",
      },
      {
        heading: "What \u2018Without Losing Quality\u2019 Actually Means",
        body: "In practical terms, \u2018without losing quality\u2019 means the compressed image looks acceptable for its intended purpose: readable, recognizable, and not visibly degraded. For a government job portal or scholarship form, an applicant portrait at 20KB should still clearly show your face and expression. At 50KB it can retain facial details clearly. No compression tool makes a 2MB photo become 10KB without noticeable quality loss.",
      },
      {
        heading: "How to Get the Best Result with Appliory",
        body: "Go to appliory.tech/tools/image-compressor. Upload your JPEG or PNG photo. Set your target size (20KB, 50KB, 100KB, 200KB, or custom). Appliory progressively reduces JPEG quality and pixel dimensions together to reach the target. Preview the result before downloading \u2014 if detail loss is unacceptable, try a slightly higher target. For extreme limits like 20KB, the final quality depends heavily on the original image dimensions: a photo cropped tightly around the subject compresses much better than a wide-angle shot.",
      },
      {
        heading: "Tips for Best Quality at a Tight KB Limit",
        body: "Start with the highest-quality JPEG original you have. Crop the image to remove unnecessary background before compressing. For portrait photos, tight face crops compress better than full-body shots. Ensure good lighting in the original \u2014 dark or grainy photos compress worse. Avoid re-compressing an already compressed JPEG, which introduces additional artifacts. If your photo is a PNG, let Appliory convert it to JPEG as part of the compression.",
      },
    ],
    faqs: [
      [
        "What is the best free image compressor online?",
        "Appliory\u2019s Image Compressor is free, runs entirely in your browser with no uploads, and lets you set a custom KB target with a live preview of the compressed result.",
      ],
      [
        "Can I compress an image to exactly 20KB or 50KB?",
        "Appliory targets the size you specify, but the exact achievable size depends on the original image content, dimensions, and format. Very small images or images with limited detail may reach the target easily; complex high-resolution photos may not compress to extremely low targets without significant quality reduction.",
      ],
      [
        "Does compressing an image multiple times reduce quality further?",
        "Yes. Each JPEG compression cycle discards some data. Re-compressing an already compressed JPEG makes artifacts worse. Always start from the best original you have.",
      ],
    ],
    relatedTool: {
      label: "Free Image Compressor \u2014 Compress JPG, PNG & WebP to KB",
      href: "/tools/image-compressor",
    },
  },
  {
    slug: "how-to-count-pdf-pages-online",
    title: "How to Count PDF Pages Online Free",
    metaTitle: "How to Count PDF Pages Online Free | Appliory",
    metaDescription:
      "Count pages in one or multiple PDFs instantly, check page limits for university or job applications, and generate a document summary. Free, private, no upload.",
    category: "PDF Tools",
    tag: "PDF \u00b7 Page Counter",
    date: "2026-11-28",
    readTime: "4 min read",
    intro:
      "Many application portals, universities, and employers set strict page limits for submitted documents: a CV limited to 2 pages, a research proposal capped at 10, a statement of purpose at 1 page. Appliory\u2019s free PDF Page Counter lets you check page counts instantly without uploading your documents.",
    keywords: [
      "count pdf pages online",
      "pdf page counter online",
      "how to count pdf pages",
      "pdf page counter free",
      "count pages in pdf",
      "page counter pdf",
      "pdf counter online",
      "pdf count pages",
      "check pdf pages",
      "how many pages in my pdf",
      "count pages in multiple pdfs",
      "pdf page limit checker",
      "check cv page length online",
    ],
    sections: [
      {
        heading: "Why Page Count Matters for Applications",
        body: "Many institutions enforce strict page limits: HEC scholarship research proposals often cap at 10 pages, university SOP forms at 1\u20132 pages, and many CV screening systems prefer 2-page CVs. Submitting a document with the wrong page count can lead to automatic rejection or penalization. Verifying your page count before submission is a simple check that prevents avoidable errors.",
      },
      {
        heading: "How to Count Pages with Appliory",
        body: "Go to appliory.tech/tools/pdf-page-counter. Click the upload area and select your PDF file or multiple PDF files at once. Appliory reads each file locally in your browser using PDF.js and displays the exact page count, number of text pages, and number of image-only pages for each file. No data is transmitted to any server.",
      },
      {
        heading: "Checking Multiple PDFs at Once",
        body: "If your application includes multiple documents \u2014 a CV, a statement of purpose, reference letters, and a research proposal \u2014 you can load all of them into Appliory simultaneously and review page counts for each in a single session. This saves time compared to opening each file separately.",
      },
      {
        heading: "Using the Page Limit Checker",
        body: "Appliory\u2019s page counter also includes a page limit checker: enter the maximum page count specified by your institution (e.g. 10 pages) and Appliory highlights which files exceed the limit. This is particularly useful for research proposals, grant applications, and scholarship documents where multiple files must each meet separate page ceilings.",
      },
      {
        heading: "Document Summary Feature",
        body: "In addition to page counts, Appliory can generate a brief extractive summary of your PDF\u2019s text content. This summary is produced locally by selecting representative sentences from each page \u2014 no AI model and no server are involved. It is useful for quickly reviewing what content is on each page, especially for large multi-page documents. Note: pages with no selectable text (scanned images) cannot be summarized and are flagged for manual review.",
      },
    ],
    faqs: [
      [
        "How do I count the pages in a PDF without opening it?",
        "Use Appliory\u2019s PDF Page Counter at appliory.tech/tools/pdf-page-counter. Select the PDF file and the exact page count is displayed instantly without you needing to scroll through the document.",
      ],
      [
        "Can I count pages in multiple PDFs at once?",
        "Yes. Appliory lets you load multiple PDF files in a single session and displays the page count for each file individually.",
      ],
      [
        "Does a page with only an image count as a page?",
        "Yes. All pages in the PDF \u2014 whether they contain text, images, or both \u2014 are counted. Appliory additionally shows how many pages contain extractable text and how many are image-only.",
      ],
      [
        "Is my PDF uploaded to a server?",
        "No. Appliory reads your PDF entirely within your browser using PDF.js. The file is never transmitted to our servers.",
      ],
    ],
    relatedTool: {
      label: "PDF Page Counter \u2014 Free Online",
      href: "/tools/pdf-page-counter",
    },
  },
'''

# Insert before the final ];
content = content.replace('\n];', new_articles + '\n];', 1)

open(path, 'w', encoding='utf-8').write(content)

# Verify
content2 = open(path, encoding='utf-8').read()
checks = [
    'how-to-convert-pdf-table-to-excel',
    'how-to-make-passport-photo-online-free',
    'how-to-compress-image-without-losing-quality',
    'how-to-count-pdf-pages-online',
]
for slug in checks:
    print(f'  {slug}: {"OK" if slug in content2 else "MISSING"}')

print(f'  Total blog.ts size: {len(content2)} chars')
