export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  tag: string;
  date: string;
  readTime: string;
  intro: string;
  keywords: string[];
  sections: {
    heading: string;
    body: string;
  }[];
  faqs: [string, string][];
  relatedTool?: { label: string; href: string };
}

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-compress-image-to-20kb-for-ppsc-fpsc",
    title: "How to Compress Image to 20KB for PPSC, FPSC, and Government Job Portals",
    metaTitle: "PPSC & FPSC Photo Size Guide: KB Limits | Appliory",
    metaDescription:
      "Learn how to compress JPG and PNG photos under 20KB for PPSC, FPSC, NTS, and government job portals. Keep text and face sharp with 100% private in-browser tools.",
    category: "Image Tools",
    tag: "PPSC · FPSC · NTS",
    date: "2026-10-31",
    readTime: "4 min read",
    intro:
      "A 20KB preset can help you meet strict image upload limits when specified by your application. Check the actual output and verify your portal's official requirements before submission. Official guidelines: PPSC specifies photographs and CNIC front images under 25KB (ppsc.gop.pk), while FPSC 2025/current guidelines specify photographs under 30KB (fpsc.gov.pk). Testing agencies like NTS and HEC may accommodate up to 5MB on specific programs (e.g. HEC BF-III). Here is how to compress your image to your portal's target size directly in your browser without cloud uploads.",
    keywords: [
      "compress image to 20kb",
      "ppsc photo compressor 20kb",
      "ppsc photo size reducer 20kb",
      "ppsc photo size",
      "resize photo for ppsc application online",
      "fpsc photo requirements",
      "fpsc photo size 20kb",
      "nts photo size kb",
      "compress photo for government job portal",
      "resize photo for job application pakistan",
      "compress picture for ppsc 20kb",
      "compress photo to 20kb online",
      "compress jpeg to 20kb",
      "compress jpg to 20kb",
      "resize photo to 20kb online free",
      "ppsc challan compress 25kb",
      "signature resizer 20kb",
      "photo size reducer to 20kb",
      "20kb photo converter",
    ],
    sections: [
      {
        heading: "Why Government Portals Enforce Image Size Limits",
        body: "Public service commissions and testing agencies enforce file size ceilings — such as under 25KB for PPSC or under 30KB for FPSC — to standardize applicant records and keep high-volume submission servers fast. Calibrated presets (20KB or 25KB) provide practical starting points whenever an application specifies a low ceiling. Supported formats are standard JPEG (JPG) files.",
      },
      {
        heading: "What Happens If Your Photo Exceeds the Portal Limit",
        body: "If you try to upload a photo exceeding the portal ceiling, the submission form will show an error like 'File size exceeds limit' or 'Invalid file'. Many applicants encounter issues because high-resolution smartphone camera photos can easily exceed 2MB or 5MB. Inspecting and adjusting your file size before uploading prevents last-minute errors. Always consult your active job advertisement for exact portal parameters.",
      },
      {
        heading: "How to Compress Your Photo to 20KB — Step by Step",
        body: "Open Appliory's free Image Compressor at appliory.tech/tools/compress-image-to-20kb. Click the upload area or drag your photo into it. Set the target size to 20KB (or 25KB depending on your portal). Click Compress. The tool optimizes your photo's pixel dimensions and JPEG quality progressively. Preview the result — if it looks sharp and recognizable, download it. No account is needed and your photo never leaves your device.",
      },
      {
        heading: "Tips for Best Photo Quality at 20KB",
        body: "Start with a clear, well-lit JPEG photo. Avoid PNG for government portals — PNG files use lossless compression and cannot be reduced as aggressively as JPEG. Crop your photo to the required dimensions (usually 35×45mm or passport size) before compressing. A smaller canvas means less data and better quality at the same file size. For best results, use a plain white or light background.",
      },
      {
        heading: "Balancing File Size and Image Clarity",
        body: "Government recruitment portals require both: compliance with the maximum file-size limit and recognizable visual clarity. A photo that is under 20KB but heavily pixelated, blurred, or distorted may lead to scrutiny during scrutiny of documents or identity verification at exam centers. Appliory preserves facial clarity while reducing file size so your document remains legible.",
      },
      {
        heading: "Privacy — Your Photo Stays on Your Device",
        body: "Unlike cloud-based compressors that upload your photo to their servers, Appliory processes everything inside your browser using HTML5 Canvas. Your photo is never sent to any server, stored, or analyzed. This is especially important when your photo contains a government-issued ID or biometric data.",
      },
    ],
    faqs: [
      [
        "Can I compress a PNG photo to 20KB for PPSC?",
        "Yes, but we recommend converting it to JPEG first. PNG files use lossless compression, which means they cannot be reduced as much as JPEG without losing data. Check your specific portal's format requirement before submitting — PPSC and FPSC portals specify JPEG, but other portals may differ.",
      ],
      [
        "What if my photo is already 20KB but still gets rejected?",
        "The portal may be checking dimensions in addition to file size. Make sure your photo is the correct size (usually 213×213 pixels or 35×45mm at 96 DPI). Use Appliory's Image Resizer to set exact dimensions before compressing.",
      ],
      [
        "Is Appliory's image compressor completely free?",
        "Yes. Appliory is 100% free with no account required. There are no hidden fees, watermarks, or download limits.",
      ],
    ],
    relatedTool: {
      label: "Compress Image to 20KB — Free Tool",
      href: "/tools/compress-image-to-20kb",
    },
  },
  {
    slug: "how-to-compress-image-to-50kb",
    title: "How to Compress Image to 50KB for University and Scholarship Applications",
    metaTitle: "Compress Image to 50KB Free Online — University & Scholarship Portals",
    metaDescription:
      "Learn how to compress JPG, PNG, and WebP images toward a 50KB target for university admissions, scholarship portals, and visa forms. Fast, free, and 100% private.",
    category: "Image Tools",
    tag: "Scholarships · Universities",
    date: "2026-10-31",
    readTime: "4 min read",
    intro:
      "This guide explains how to reduce an image toward a 50KB target using Appliory's free online image compressor. The achievable file size and final image quality depend on the original image, dimensions and compression settings. Always review the output and confirm your application's official upload requirements before submitting.",
    keywords: [
      "compress image to 50kb",
      "compress photo for university admission",
      "reduce image size 50kb",
      "scholarship photo size kb",
      "compress image for visa application",
      "online image compressor 50kb",
      "compress jpeg to 50kb",
      "compress jpg to 50kb online",
      "reduce photo to 50kb",
      "image compressor 50kb online",
      "50kb photo converter online free",
      "resize photo to 50kb",
      "compress picture to 50kb",
      "photo size reducer to 50kb",
      "compress passport photo to 50kb",
      "compress hec scholarship photo",
      "compress photo for erasmus application",
      "compress photo for visa online",
      "make image 50kb for university portal",
      "photo compressor 50kb free",
    ],
    sections: [
      {
        heading: "When Do You Need an Image Under 50KB?",
        body: "Several online admissions systems, college application forms, competitive exam portals, and specific student ID registration platforms enforce an explicit 50KB file size cap for uploaded passport-style portraits or supporting documents. However, photo requirements vary considerably between institutions: while some portals enforce a strict 50KB ceiling, others allow up to 100KB, 200KB, or even 500KB (and in certain cases like UK digital passport renewals, 50KB is the minimum allowed size rather than the maximum). Before preparing your file, always check your institution's specific instructions. This guide serves as a practical tutorial for reducing any oversized photo to under 50KB when your portal enforces that limit.",
      },
      {
        heading: "The Difference Between 20KB and 50KB Limits",
        body: "A 50KB limit gives your photo more room for detail compared to 20KB. This means you can keep a higher JPEG quality setting while still meeting the limit. For passport and visa photos where facial features must be clearly visible to biometric systems, 50KB is a more comfortable target than 20KB.",
      },
      {
        heading: "How to Compress Your Image to 50KB",
        body: "Go to Appliory's Compress Image to 50KB tool. Upload your photo by clicking or dragging it into the upload zone. The tool will automatically reduce the file size while trying to preserve as much quality as possible. Download the compressed result. The entire process happens in your browser — nothing is uploaded to any server.",
      },
      {
        heading: "What About WebP and PNG Images",
        body: "WebP images can be converted and compressed efficiently. PNG images should ideally be converted to JPEG before targeting a 50KB limit, because PNG lossless compression has a ceiling. If the portal explicitly requires PNG, Appliory can still reduce the file size, though the result depends heavily on the image content.",
      },
      {
        heading: "Checking the Output Before Submitting",
        body: "Always open the downloaded file before uploading to the portal. Check that your face or the document content is clearly readable. Check that the background matches the requirements (white or light blue for most passport photos). Verify the file size by right-clicking the file and viewing Properties.",
      },
    ],
    faqs: [
      [
        "Will compressing to 50KB reduce photo quality significantly?",
        "At 50KB, most photos retain excellent visual quality. The tool adjusts JPEG quality progressively, so the result is the best quality achievable at that file size.",
      ],
      [
        "Can I compress a screenshot to 50KB?",
        "Yes. Screenshots saved as PNG can be large. The compressor can reduce them to 50KB, though text-heavy screenshots may appear blurry at very low sizes. Try a higher target first.",
      ],
      [
        "Does Appliory store my compressed photos?",
        "No. Your photo is processed entirely in your browser and is never sent to any server. When you close the tab, the image is gone.",
      ],
    ],
    relatedTool: {
      label: "Compress Image to 50KB — Free Tool",
      href: "/tools/compress-image-to-50kb",
    },
  },
  {
    slug: "how-to-convert-pdf-to-excel",
    title: "How to Convert a PDF Table to Excel Without Uploading to Any Server",
    metaTitle: "How to Convert PDF Tables to Excel: Guide | Appliory",
    metaDescription:
      "Convert PDF tables into editable Excel (.xlsx) and CSV spreadsheets locally in your browser. Perfect for payroll reports and financial sheets with zero uploads.",
    category: "PDF Tools",
    tag: "PDF · Excel · Privacy",
    date: "2026-10-31",
    readTime: "5 min read",
    intro:
      "Most online PDF to Excel converters upload your document to a cloud server. If your PDF contains payroll data, employee IDs, salaries, or financial records, this is a serious privacy risk. Appliory converts PDF tables directly in your browser — nothing leaves your device.",
    keywords: [
      "convert pdf to excel",
      "pdf table to excel free",
      "pdf to xlsx without upload",
      "extract table from pdf",
      "pdf to csv converter",
      "private pdf to excel converter",
      "payroll pdf to excel",
      "convert pdf to excel online free",
      "pdf to excel converter without email",
      "pdf to excel free no limits",
      "convert bank statement pdf to excel free",
      "extract table from pdf to excel online",
      "pdf to xlsx converter free",
    ],
    sections: [
      {
        heading: "Why PDF to Excel Conversion Is Difficult",
        body: "PDFs were designed for viewing, not for data extraction. Tables in a PDF are stored as positioned text elements — not as actual rows and columns. A PDF converter must reconstruct the table structure by analyzing the X and Y positions of every text item on every page. This works well for simple, clean tables, but complex merged cells or multi-page reports are more challenging.",
      },
      {
        heading: "What Types of PDFs Work Best",
        body: "Text-based PDFs — those created directly from Excel, Word, or accounting software — convert well because the text is embedded and selectable. Scanned PDFs are images of documents; without OCR (optical character recognition), the text cannot be extracted. Appliory's converter works with text-based PDFs and clearly labels uncertain rows so you can review them.",
      },
      {
        heading: "How to Convert Your PDF to Excel Using Appliory",
        body: "Open the PDF to Excel Converter at appliory.tech/tools/pdf-to-excel. Upload your PDF. Choose the page range if you only need specific pages — useful for large payroll reports. Click Extract Table. Review the result in the editable preview grid. Apply cleanup options: fill down empty employee IDs, remove repeated header rows, or add page numbers as a reference column. Click Download Excel or Download CSV.",
      },
      {
        heading: "Intelligent Payroll Report Cleanup",
        body: "Payroll PDFs often list an employee ID once at the top and then have multiple pay lines below it without repeating the ID. Appliory's Fill Down feature detects this pattern and fills the employee ID into every row that belongs to that employee. This makes the Excel output ready for pivot tables and VLOOKUP without manual editing.",
      },
      {
        heading: "Reviewing the Output Before Use",
        body: "Always review the extracted table. Numbers with leading zeros — like employee IDs starting with 0 — are preserved as text strings so Excel does not strip them. Check totals against the original PDF. For financial data, always treat the PDF as the authoritative source and the Excel as a working copy.",
      },
      {
        heading: "Privacy — Why This Matters for Payroll Data",
        body: "Cloud PDF converters store your uploaded document on their servers, sometimes for days. A payroll PDF can contain hundreds of employees' names, IDs, salaries, and bank account details. Appliory uses PDF.js — a JavaScript library — to read the PDF locally in your browser. No data is sent anywhere.",
      },
    ],
    faqs: [
      [
        "Can Appliory convert scanned PDFs to Excel?",
        "Not directly. Scanned PDFs are images, and extracting text requires OCR (optical character recognition). Appliory works with text-based PDFs. If your PDF was generated from accounting software or Excel, it will convert correctly.",
      ],
      [
        "What if the table columns are mixed up?",
        "PDF table extraction depends on the X positions of text items. Some PDFs with unusual layouts may produce misaligned columns. Use the editable grid to correct individual cells, or download the CSV and clean it in Excel.",
      ],
      [
        "Is there a file size limit?",
        "Appliory processes PDFs locally, so the limit depends on your device's memory. Very large PDFs (100+ pages) should be processed in page ranges using the Page Range option.",
      ],
    ],
    relatedTool: {
      label: "PDF to Excel Converter — Free Tool",
      href: "/tools/pdf-to-excel",
    },
  },
  {
    slug: "how-to-make-passport-photo-online-free",
    title: "How to Make a Passport Size Photo Online Free — 2×2 Inch and 35×45mm",
    metaTitle: "Passport Photo Size Guide: 2×2 & 35×45mm | Appliory",
    metaDescription:
      "Create official 2x2 inch and 35x45mm passport and visa photos online for free. Adjust dimensions, maintain aspect ratio, and download privately with zero uploads.",
    category: "Image Tools",
    tag: "Passport · Visa · Photo",
    date: "2026-10-31",
    readTime: "4 min read",
    intro:
      "Commercial passport photo studios charge per print. Online services upload your face to their servers. Appliory's Passport Photo Maker creates correctly sized passport and visa photos directly in your browser — free, instant, and private.",
    keywords: [
      "passport photo online free",
      "make passport size photo",
      "2x2 inch passport photo online",
      "35x45mm passport photo",
      "visa photo maker free",
      "passport photo pakistan online",
      "passport size photo generator",
      "passport size photo maker",
      "passport photo resizer",
      "passport size photo maker online free",
      "create passport photo free",
      "make passport size photo online",
      "convert photo to passport size online free",
      "passport photo 600x600",
      "make a passport photo online free",
      "online passport photo maker free",
      "passport size photo free",
      "2x2 passport photo online free",
      "online passport size photo",
      "how to make passport photo at home",
      "passport size photo dimensions",
      "photo resize for visa online free",
      "how to resize photo for oci application",
      "35x45 mm photo resizer online free",
      "make passport size photo in mobile free",
      "pakistan passport size photo requirement",
    ],
    sections: [
      {
        heading: "Standard Passport & Visa Photo Sizes: Digital Uploads vs Physical Prints (Verified November 2026)",
        body: "Official passport and visa photo rules distinguish between online digital portals and physical printed submissions. Here are the official country-specific requirements:\n\n• US DS-160 Digital Visa: The U.S. Department of State permits square dimensions from 600×600 to 1200×1200 pixels in JPEG format, with file size under 240KB (Reference: travel.state.gov).\n• US Diversity Visa (DV Lottery): Requires exactly 600×600 pixels in JPEG format, max 240KB.\n• UK Digital Passport: HM Passport Office online requires a minimum of 600×750 pixels and a file size between 50KB and 10MB (Reference: gov.uk).\n• UK Visa Digital: UK Visas and Immigration requires at least 600×750 pixels and allows up to 6MB file size (Reference: gov.uk).\n• Pakistan Pak-Identity: NADRA online requires exactly 350×467 pixels, max 3MB (Reference: id.nadra.gov.pk).\n• 35×45mm Physical Prints: Standard across the UK, Schengen Area, Pakistan, and India (approx. 413×531 pixels at 300 DPI).\n\nAppliory's Passport Photo Maker includes dedicated presets for each of these official standards.",
      },
      {
        heading: "Background Requirements for Passport Photos",
        body: "Most countries require a plain white or light grey background. The USA requires white. The UK accepts white or light grey. UAE and most Gulf state visa photos require white. Take your photo in front of a clean white wall or plain light background with even lighting before resizing.",
      },
      {
        heading: "How to Format Your Passport Photo Using Appliory",
        body: "Open the Passport Photo Maker at appliory.tech/tools/passport-photo-maker. Upload a clear portrait photo. Select your required preset — US DS-160 Digital (600–1200px, max 240KB), US Diversity Visa (600×600px), UK Digital Passport (600×750px, 50KB–10MB), UK Visa Digital (600×750px, max 6MB), Pakistan Pak-Identity (350×467px), or 35×45mm physical print (413×531px). Appliory scales and formats your image to exact pixel dimensions. Download your formatted photo instantly with 100% in-browser privacy.",
      },
      {
        heading: "Biometric Requirements Beyond Dimensions (Important Disclaimer)",
        body: "Formatting your photo to 600×600 px or 35×45 mm adjusts the pixel canvas, but passport and consular authorities evaluate biometric standards separately. For official acceptance: your head must measure between 50% and 69% of the frame's total height, eyes must look straight ahead with a neutral facial expression, no eyeglasses or glare are permitted, and lighting must be uniform with zero shadows across the face or plain white background. Resizing pixel dimensions with an online tool does not guarantee biometric approval if your underlying portrait violates these framing or lighting standards.",
      },
      {
        heading: "Printing and Uploading Your Passport Photo",
        body: "You can upload the downloaded digital photo directly to online visa and passport portals. For physical submissions, copy the downloaded image to your phone or USB drive and print it on standard glossy photo paper at any local printing studio at 100% scale without borderless stretching.",
      },
    ],
    faqs: [
      [
        "Can I use a selfie for my passport photo?",
        "It depends on the quality. Selfies taken in good light with a plain background often work. The requirements are about technical quality — not about how the photo was taken.",
      ],
      [
        "Does Appliory remove the background automatically?",
        "No. Appliory resizes and scales your portrait photo to exact pixel dimensions locally on your device. For official passport acceptance, always take your photo in front of an actual plain white or light-coloured wall with good lighting.",
      ],
      [
        "Is Appliory's passport photo maker really free?",
        "Yes, completely free. No watermark, no account, no subscription. Your photo stays in your browser and is never uploaded.",
      ],
    ],
    relatedTool: {
      label: "Passport Photo Maker — Free Tool",
      href: "/tools/passport-photo-maker",
    },
  },
  {
    slug: "how-to-reduce-image-file-size-without-losing-quality",
    title: "How to Reduce Image File Size Without Losing Quality",
    metaTitle: "Reduce Image File Size Without Losing Quality — Free Online",
    metaDescription:
      "Learn how to compress JPG, PNG, and WebP images while preserving crisp clarity. Practical dimension scaling and quality tips for job portals and email attachments.",
    category: "Image Tools",
    tag: "Image Compression · Quality",
    date: "2026-10-31",
    readTime: "5 min read",
    intro:
      "Reducing an image's file size without visible quality loss is possible — if you understand the right approach. This guide explains compression types, format choices, and the practical steps to get the smallest file with the sharpest result.",
    keywords: [
      "reduce image file size without losing quality",
      "compress image without quality loss",
      "best image compression online",
      "compress jpg without losing quality",
      "reduce png file size",
      "online image optimizer free",
      "compress image without losing quality",
      "reduce image size in kb",
      "compress jpeg online free",
      "photo size reducer in kb",
      "compress picture in kb",
      "reduce photo size in kb",
    ],
    sections: [
      {
        heading: "Lossy vs Lossless Compression — What Is the Difference",
        body: "Lossless compression reduces file size without discarding any image data. The image is pixel-for-pixel identical to the original. PNG uses lossless compression. Lossy compression discards some image data — typically fine details and color transitions — to achieve much smaller files. JPEG uses lossy compression. Most images can tolerate moderate lossy compression with no visible difference to the human eye.",
      },
      {
        heading: "Choosing the Right Format",
        body: "JPEG is best for photographs and portraits. It compresses efficiently and is universally supported by every portal and device. PNG is best for screenshots, logos, and images with text — content that needs sharp edges. WebP is a modern format that offers smaller files than both JPEG and PNG at the same quality, but not all portals accept it. For government job portals in Pakistan, always use JPEG.",
      },
      {
        heading: "The Quality Setting — Finding the Sweet Spot",
        body: "JPEG quality is typically measured from 1 to 100. Quality 80–85 produces images that look identical to quality 100 to most people, but the file is 50–70% smaller. Quality below 60 starts to show visible artifacts — blurring, color banding, and blocky areas called 'mosquito noise'. Appliory's compressor targets a file size and finds the highest quality JPEG that fits within it.",
      },
      {
        heading: "Resize Before You Compress",
        body: "The biggest factor in image file size is pixel dimensions. A photo from a modern smartphone is often 4000×3000 pixels or larger. Resizing it to 600×600 pixels before compressing dramatically reduces the file size while keeping the image clear at the size it will actually be displayed. Always resize to the required dimensions first, then compress to hit the file size limit.",
      },
      {
        heading: "Practical Steps Using Appliory",
        body: "Open the Image Compressor at appliory.tech/tools/image-compressor. Upload your image. Set the target file size in KB. Preview the result and compare quality. If the quality is acceptable, download it. If you also need to resize, use the Image Resizer first — it lets you set exact pixel dimensions — then run the compressor. Everything stays in your browser.",
      },
    ],
    faqs: [
      [
        "Why does my PNG file stay large even after compression?",
        "PNG uses lossless compression, so it cannot discard data. Convert the PNG to JPEG first, then compress it. The file will be much smaller.",
      ],
      [
        "Can I compress multiple images at once?",
        "Appliory currently processes one image at a time for the free tool. This keeps the tool fast and your device memory free.",
      ],
      [
        "Will the compressed image pass portal validation?",
        "Yes, if it meets the format and file size requirements. Portals check format (JPEG, PNG) and file size in KB. They do not check JPEG quality settings.",
      ],
    ],
    relatedTool: {
      label: "Image Compressor — Free Tool",
      href: "/tools/image-compressor",
    },
  },
  {
    slug: "what-is-appliory",
    title: "What Is Appliory? Free Document and Image Tools for Job and Scholarship Applicants",
    metaTitle: "What Is Appliory? Free Privacy-First Document & Image Tools",
    metaDescription:
      "Discover Appliory: a free, privacy-first platform offering image compressors, PDF converters, passport photo makers, and document checkers with zero server uploads.",
    category: "About Appliory",
    tag: "Overview · Privacy",
    date: "2026-10-31",
    readTime: "3 min read",
    intro:
      "Appliory is a free browser-based toolkit for students, job applicants, and professionals who need to prepare documents for online portals. Every tool processes files locally on your device — nothing is ever uploaded to a server.",
    keywords: [
      "what is appliory",
      "appliory tools",
      "free document tools online",
      "free image compressor for job applications",
      "privacy first document tools",
      "free tools for ppsc fpsc applications",
    ],
    sections: [
      {
        heading: "The Problem Appliory Solves",
        body: "Online job portals, government recruitment platforms (PPSC, FPSC, NTS), and university admissions systems enforce strict file size and format rules. Most applicants do not have easy access to tools that can compress a photo to exactly 20KB, extract a payroll table from a PDF, or create a correctly sized passport photo — without uploading their personal documents to a third-party server.",
      },
      {
        heading: "Appliory's Core Tools",
        body: "Image Compressor: reduce JPG, PNG and WebP photos to any target size (20KB, 50KB, 100KB). Compress to 20KB: dedicated tool for PPSC, FPSC and NTS portals. Compress to 50KB: for university and scholarship portals. Image Resizer: set exact pixel dimensions for 600×600 or any portal requirement. Passport Photo Maker: create 35×45mm and 2×2 inch passport photos. PDF to Excel Converter: extract tables from text-based PDFs privately. PDF Page Counter: count pages without uploading. File Size Checker: verify exact KB and MB. Document Checker: full application readiness checker with checklists.",
      },
      {
        heading: "Why Privacy Matters",
        body: "Most online tools upload your documents to cloud servers. A photo uploaded to a free compressor may be stored, analyzed, or exposed in a data breach. Appliory processes all files using browser APIs — HTML5 Canvas for images and PDF.js for PDFs. Your documents never leave your device.",
      },
      {
        heading: "Who Uses Appliory",
        body: "Students applying for HEC scholarships, Chevening, Commonwealth, and Fulbright. Job applicants uploading to PPSC, FPSC, NTS, ETEA, and corporate HR portals. Payroll and HR staff extracting data from salary PDFs. Professionals preparing visa and travel documents. Anyone who needs to resize, compress, or check a document privately.",
      },
    ],
    faqs: [
      [
        "Is Appliory completely free?",
        "Yes. All tools are free with no account, no watermark, and no subscription.",
      ],
      [
        "Does Appliory work on mobile?",
        "Yes. Appliory is fully responsive and works on Android and iOS browsers.",
      ],
      [
        "Who made Appliory?",
        "Appliory was built by Ammar Hassan Malik, a software engineer based in Pakistan.",
      ],
    ],
    relatedTool: {
      label: "Explore All Free Tools",
      href: "/tools",
    },
  },
  {
    slug: "how-to-resize-ppsc-fpsc-challan-form-to-25kb",
    title: "How to Resize PPSC Fee Challan Form 32-A to 25KB Online (Free)",
    metaTitle: "Resize PPSC Challan Form to 25KB Online Free",
    metaDescription:
      "Compress paid PPSC Form 32-A bank fee challan scans under 25KB for online job applications when requested. Crop borders and preserve bank stamps with 100% private tools.",
    category: "Challan & Fee Receipts",
    tag: "PPSC · Challan · Form 32-A",
    date: "2026-11-01",
    readTime: "6 min read",
    intro:
      "When applying online for Punjab Public Service Commission (PPSC) jobs, candidates who deposit fees manually at authorized bank branches may need to upload a cropped scan of their paid Form 32-A receipt under 25KB. (Note: FPSC online applications now primarily use electronic PSID / 1Link payments and do not require challan uploads, while PPSC also supports online ePay Punjab). Here is a complete guide to compress your paid bank fee receipt when an image attachment is required.",
    keywords: [
      "resize challan form to 25kb",
      "ppsc challan form compress 25kb",
      "fpsc challan size reducer",
      "fpsc challan form compress 25kb online",
      "compress ppsc challan online free",
      "challan image size less than 25kb",
      "ppsc bank challan size reducer",
      "compress 32a challan form to 25kb",
      "ppsc fee challan scan size",
      "resize ppsc challan in mobile",
      "resize bank receipt to 25kb",
      "ppsc challan compress 25kb",
      "ppsc image resize",
      "ppsc challan compressor 25kb",
    ],
    sections: [
      {
        heading: "Why PPSC Enforces a Strict 25KB Challan Scan Limit",
        body: "The Punjab Public Service Commission (PPSC) enforces a 25KB file size limit for uploaded fee challan scans (Form 32-A) whenever manual bank deposits are submitted. With hundreds of thousands of candidates applying during major recruitment drives, compact file limits keep verification portals fast and responsive. A 25KB JPEG file is sufficient for verification officers to inspect the cashier's stamp, deposit scroll number, branch code, and deposit date — provided the candidate crops away unnecessary blank paper borders before compressing.",
      },
      {
        heading: "Fee Payment Verification: PPSC vs FPSC",
        body: "It is important to understand modern recruitment processes in Pakistan: FPSC has modernized its portal to verify fees via online PSID / 1Link electronic systems, where no challan image upload is needed (candidates only upload a photograph under 30KB). Similarly, PPSC offers online payment via ePay Punjab. However, candidates depositing fees manually via National Bank of Pakistan (NBP) Treasury Challan Form 32-A should keep their stamped receipt safe, and crop and compress the receipt to under 25KB if their specific advertisement requires an image upload.",
      },
      {
        heading: "What Information Must Remain Readable at 25KB",
        body: "Before compressing your challan, you need to know exactly what must stay clear in the final image. The bank branch code and branch name must be readable so administrators can verify the payment location. The deposit reference number or scroll number is the unique transaction identifier — this must be crystal clear. The bank cashier's official stamp or seal must be visible. The date of payment confirms the challan was paid before the application deadline. The applicant's CNIC number links the payment to your account. The amount deposited confirms the correct fee was paid. Everything else — blank paper margins, printed form text, and decorative borders — is not needed by the reviewer and can be safely removed by cropping.",
      },
      {
        heading: "Crucial Rule: Always Crop Before You Compress",
        body: "This is the single most important rule for getting a legible 25KB challan. A bank fee challan is usually a full A4 or half-A4 sheet. If you photograph the entire sheet and then compress it down to 25KB, the compression algorithm has to discard an enormous amount of data to hit the target. The result is a blurry, pixelated image where the bank stamp looks like a smudge and the deposit number is unreadable. By cropping the image to only the applicant's copy area — typically a strip 8–10 cm wide and 5–7 cm tall — you dramatically reduce the total pixel area. This means the compression algorithm has far less work to do, and your 25KB budget goes entirely toward preserving the sharp edges of the stamp and the printed numbers.",
      },
      {
        heading: "How to Take a Good Challan Photo on Your Mobile",
        body: "The quality of your compressed challan depends entirely on the quality of the original photo. Here are specific steps to get a usable image before you even open a compression tool. Place the challan flat on a table in a well-lit room. Avoid direct sunlight, which creates glare that washes out printed text. Use your phone's rear camera — the front camera is lower resolution on most phones. Hold the phone directly above the challan, parallel to the surface, to avoid trapezoidal distortion. Tap on the challan in your camera app to focus precisely on the printed text. Take 2–3 shots and choose the sharpest one. If the image looks blurry or the stamp is hard to read in the full-resolution photo, it will be unreadable after compression. Take a fresh photo rather than compressing a poor-quality original.",
      },
      {
        heading: "How to Compress Your Challan to 25KB Using Appliory",
        body: "Open Appliory's free Compress Image to 20KB or 25KB tool at appliory.tech/tools/compress-image-to-20kb. First, use your phone's default photo editor or any free crop tool to crop tightly around the applicant's copy portion of the challan. Remove all white paper margins and trim to just the essential area with the deposit number and bank stamp. Then select or drag your cropped challan photo into Appliory. The tool automatically calibrates both pixel dimensions and JPEG compression quality in multiple passes to reach the smallest file size while keeping text edges sharp. Download your JPEG file. The processing happens entirely inside your browser — your bank receipts, CNIC details, and transaction information are never uploaded to external servers.",
      },
      {
        heading: "Verifying the Result Before Portal Submission",
        body: "After downloading your compressed challan, open the image file on your phone or computer screen and zoom in to 100% view. Specifically check: Can you read all digits of the deposit reference or scroll number clearly? Is the bank cashier stamp or seal visible enough to confirm it is an official stamp? Are the date and deposited amount legible? If yes to all three, your challan will pass manual verification. If any text looks blurry, it means you either started with a low-quality photo or the compression was too aggressive. In that case, retake the original photo in better lighting and repeat the process. Submit the compressed image to your PPSC or FPSC portal only after confirming all critical information is readable.",
      },
      {
        heading: "Common Mistakes That Lead to Challan Rejection",
        body: "Many candidates make avoidable mistakes when preparing their challan scans. Submitting the entire A4 sheet without cropping is the most common error — it forces heavy compression and destroys legibility. Using a screenshot instead of a direct photo produces lower image quality because screenshots are compressed twice. Using PNG format instead of JPEG produces larger file sizes at the same visual quality — PPSC and FPSC portals require JPEG specifically. Compressing on a mobile app that adds watermarks can get your application flagged. And submitting a photocopy instead of the original challan may be rejected regardless of file size, as the official stamp needs to be from the bank's actual ink pad.",
      },
    ],
    faqs: [
      [
        "Can I upload a PDF challan to PPSC?",
        "No. PPSC and FPSC strictly require image format (JPG or JPEG) under 25KB for fee challan verification. If your bank gave you a printed challan, photograph it and compress the image. If your bank gave you a digital PDF receipt, take a screenshot of the relevant section and compress that image.",
      ],
      [
        "Will the bank stamp remain clear at 25KB?",
        "Yes, provided you cropped out all unnecessary white borders before compressing. The key is that 25KB is sufficient for a small, tightly cropped area showing the stamp, deposit number, and date. If you try to fit the entire A4 sheet into 25KB, the stamp will become illegible.",
      ],
      [
        "What if I cannot get below 25KB without the image becoming blurry?",
        "This usually means the original photo area is still too large. Try cropping even more aggressively — focus only on the bank stamp, deposit reference number, and date, eliminating everything else. A well-cropped 400×300 pixel image can be compressed to under 25KB with excellent clarity.",
      ],
      [
        "Does Appliory store my bank fee receipt?",
        "No. Appliory processes everything locally in your browser memory using HTML5 Canvas. Nothing is transmitted to any cloud database, server, or third party. When you close the browser tab, all loaded files are cleared automatically from device memory.",
      ],
      [
        "My challan was deposited at HBL / UBL / ABL — does it matter which bank?",
        "No. The compression process is identical regardless of which bank issued your challan. What matters is that your photo shows the official bank cashier stamp, the deposit reference number, and the amount deposited. All Pakistani bank challans follow the same general format.",
      ],
    ],
    relatedTool: {
      label: "Compress Challan to 20KB/25KB",
      href: "/tools/compress-image-to-20kb",
    },
  },
  {
    slug: "how-to-compress-signature-to-20kb",
    title: "How to Compress Signature to 20KB for Online Job Applications",
    metaTitle: "Compress Signature to 20KB Online Free (Sharp & Clear)",
    metaDescription:
      "Compress scanned signature images to under 20KB for job applications, competitive exams, and university portals without blur. Crop ink tightly and optimize locally with zero uploads.",
    category: "Signature Tools",
    tag: "Signature · PPSC · Jobs",
    date: "2026-11-01",
    readTime: "5 min read",
    intro:
      "Many online recruitment portals, competitive examination forms, and university admissions systems require a candidate's digital signature to be compressed to a small file size (such as under 20KB, 25KB, or 50KB). A smartphone photo of a signature is typically 2MB to 4MB, which exceeds portal limits. This guide explains how to crop and compress your signature to under 20KB cleanly without losing line clarity or turning ink strokes into blurry noise.",
    keywords: [
      "compress signature to 20kb",
      "signature resizer online 20kb",
      "reduce signature size in kb",
      "ppsc signature size online",
      "compress signature for job application",
      "signature resizer 20kb",
      "reduce signature size to 20kb",
      "online signature compressor 20kb",
      "compress signature online",
      "resize signature image in kb",
      "signature size 10kb to 20kb online",
      "signature resize 10 to 20 kb",
      "signature resize 10 kb to 20kb",
      "compress signature to 20 kb",
    ],
    sections: [
      {
        heading: "Why Portals Require Lightweight Signature Images",
        body: "Recruitment portals and university admission forms often set tight file size limits (such as 20KB or 50KB) for digital signature uploads because signature images are stored directly in applicant database records. While modern candidate portals vary in their allowed upload size (with some allowing up to 100KB or more), preparing a lightweight signature under 20KB ensures your file will not be rejected by older or restrictive portal systems.",
      },
      {
        heading: "How to Capture a Perfect Signature for Compression",
        body: "The quality of your digital signature starts long before you open any compression tool. Begin by signing on clean, unlined white paper using a dark blue or black ballpoint pen. Avoid felt-tip markers or gel pens that can smear. Write your signature at a comfortable, medium size — not too small and not so large that it fills the entire page. Place the paper flat on a table with good lighting. Overhead lighting is best — it eliminates shadows. Hold your phone directly above the signature, parallel to the paper surface, and tap to focus on the ink. The goal is to get a sharp, high-contrast image of dark ink on a pure white background. Avoid taking photos at an angle, which creates a trapezoidal distortion that makes compression less efficient. Take the photo in the highest quality your phone offers — you will crop it down afterward.",
      },
      {
        heading: "The Most Important Step: Crop Tightly Around the Ink",
        body: "This step determines whether your compressed signature is sharp or blurry. When you compress a full-sheet photo of your signature down to 20KB, the compression algorithm spends most of its data budget compressing the large blank white areas around the signature — wasting precious kilobytes on empty space. The ink strokes get the least allocation and become blurry. By cropping tightly so that the signature ink fills 80–90% of the frame — leaving only a small white margin of 10–15 pixels on each side — you redirect all 20KB of your budget to preserving the actual pen strokes. Use your phone's built-in photo editor, Windows Photos, or any free crop tool. Crop to a narrow rectangle that just contains your signature ink with minimal surrounding whitespace.",
      },
      {
        heading: "Recommended Dimensions for a Signature Image",
        body: "Most portals and university forms accept signature images in a horizontal rectangle format. The ideal dimensions for a cropped signature image are between 300×100 pixels and 500×200 pixels — wide and short, matching the natural shape of a handwritten signature. At these dimensions, a JPEG file with reasonable quality easily fits under 20KB. After cropping, check the pixel dimensions in your photo editor and resize if needed using Appliory's Image Resizer before compressing.",
      },
      {
        heading: "Compressing Your Signature to 20KB Using Appliory",
        body: "Open Appliory's Compress Image to 20KB tool at appliory.tech/tools/compress-image-to-20kb. The target size is preset to 20KB so you do not need to change any settings. Click the upload area or drag your cropped signature image into it. The tool runs multiple compression passes, progressively reducing JPEG quality until the file reaches 20KB. Because signature images are small and have high contrast between dark ink and white background, they generally compress very well — your result will typically be a sharp, clearly readable signature. Download the JPEG file and verify it looks good before uploading to the portal. All processing happens inside your browser — your signature image is never sent to any server.",
      },
      {
        heading: "What to Do If Your Signature Looks Blurry After Compression",
        body: "If your compressed signature shows blurring or ink strokes appear faded, there are a few things to try. First, check that you cropped the image tightly enough — excessive white space is the most common cause of blurry signature compression. Second, retake the original photo in better lighting — a low-light photo already has noise before compression, which amplifies after aggressive compression. Third, make sure you are using the JPEG format for output, not PNG — PNG lossless compression often cannot achieve 20KB for signature images and may produce a larger file than expected. If your signature has very fine, delicate lines, try a slightly bolder pen stroke in your original signature for better compression results.",
      },
      {
        heading: "Common Portal-Specific Signature Requirements",
        body: "Always verify the document requirements section of your specific advertisement before preparing your files, as guidelines vary across agencies and recruitment cycles. For portals specifying strict limits, compressing to a 20KB preset guarantees your file clears upload checks safely.",
      },
    ],
    faqs: [
      [
        "Should I save my signature as PNG or JPG?",
        "Most portals specify JPG or JPEG explicitly. If given a choice, JPEG is strongly preferred because it reaches smaller file sizes more reliably. A PNG signature image with the same visual quality is typically 3–5 times larger in file size than the JPEG equivalent. For a 20KB target, JPEG is almost always the correct choice.",
      ],
      [
        "What dimensions should a signature image be for PPSC?",
        "PPSC recommends approximately 213×71 pixels for signature images. However, dimensions between 300×100 and 400×150 pixels are generally accepted by most portals. The key requirements are: JPEG format, under 20KB file size, clearly readable signature, and white or light background.",
      ],
      [
        "Can I use a digital signature (typed or drawn on tablet) instead of a handwritten one?",
        "Most Pakistani government portals require a handwritten signature scanned or photographed. Digital signatures drawn with a stylus may be accepted for some university applications, but PPSC and FPSC specifically require a physically handwritten signature. When in doubt, use the handwritten approach to avoid rejection.",
      ],
      [
        "My signature has lots of loops and curves — will it compress well?",
        "Complex signatures with many loops and curves contain more image data than simple signatures, which can make it slightly harder to reach 20KB without some quality loss. The solution is to crop very tightly, ensure good lighting and contrast in the original photo, and use JPEG format for output. Most complex signatures still compress clearly to 20KB with proper preparation.",
      ],
    ],
    relatedTool: {
      label: "Compress Signature to 20KB",
      href: "/tools/compress-image-to-20kb",
    },
  },
  {
    slug: "how-to-check-image-size-and-dimensions-online",
    title: "How to Check Image Size & Dimensions Online",
    metaTitle: "How to Check Image Size & Dimensions Online",
    metaDescription:
      "Learn how to check image file size in KB and pixel dimensions on Windows, Mac, Android, and iPhone. Free, instant in-browser check with zero uploads.",
    category: "Image Tools",
    tag: "File Size · Pixels · Dimensions",
    date: "2026-11-02",
    readTime: "5 min read",
    intro:
      "Before uploading a photo to any government job portal, university admission system, or visa application, you must verify two separate technical parameters: the file size in kilobytes (KB) or megabytes (MB), and the pixel dimensions (width × height in px). An image that looks crisp on your screen can still trigger portal validation errors if it exceeds the maximum upload ceiling or fails required dimensions. This guide explains how to check both across Windows, Mac, Android, and iPhone, and how to verify or resize files instantly online with zero server uploads.",
    keywords: [
      "how to check image size",
      "how to check dimensions of an image",
      "how to check pixels of an image",
      "find image size",
      "size of an image",
      "dimensions of a photo",
      "check image size in kb online",
      "how do i know how many pixels my photo is",
      "check photo size in kb",
      "image size checker online",
      "how to see size of file",
      "file size check",
      "check file size",
      "how to check the size of a file",
      "check image dimensions online",
      "pixel size checker online free",
      "image dimensions checker online",
      "check image pixels online free",
      "image resolution checker",
      "check image width and height pixels",
      "how to find image size in kb",
      "photo dimension checker online",
      "find out image size in pixels",
      "image size finder",
      "how to know pixel of a photo",
      "online tool to check photo pixels",
    ],
    sections: [
      {
        heading: "Difference Between Image File Size (KB/MB) and Image Dimensions (Pixels)",
        body: "Understanding the distinction between file size and pixel dimensions prevents confusion during online applications:\n• Image File Size: Measured in bytes, kilobytes (KB), or megabytes (MB). This refers to disk storage space. For example, portals like PPSC specify under 25KB, FPSC specifies under 30KB, and university admission forms often cap portraits at 50KB.\n• Image Dimensions: Measured in pixels (width × height). For example, a US Visa photo requires 600×600 pixels, UK Digital Passports specify 600×750 pixels, and 35×45mm physical prints translate to 413×531 pixels at 300 DPI.\nA 600×600 pixel image can weigh 15KB or 300KB depending on compression quality, while an uncompressed smartphone camera photo can easily exceed 4000×3000 pixels and 4MB.",
      },
      {
        heading: "How to Check Image Size & Dimensions on Windows",
        body: "Windows provides two native methods to check image details without extra software:\n1. File Explorer Properties: Right-click the image file and select 'Properties'. The 'General' tab displays the exact file size in KB and bytes. Switch to the 'Details' tab to view 'Dimensions' (width and height in pixels), resolution (DPI), and bit depth.\n2. Photos App: Open the photo in the Windows Photos app, click the three-dot menu (...) at the top, and select 'File info'. A side panel immediately displays the file size, resolution in megapixels, and pixel dimensions.",
      },
      {
        heading: "How to Check Image Dimensions on Mac (macOS)",
        body: "macOS provides quick inspection tools built into Finder and Preview:\n1. Finder Get Info: Select the image file in Finder and press 'Command + I' (or right-click and select 'Get Info'). The 'More Info' section lists dimensions (e.g., 1200 × 1600) and color space, while the 'General' section shows the exact file size.\n2. Preview Inspector: Open the image in Preview and press 'Command + I' to open the Inspector window. The General Info tab shows document size in KB/MB, pixel dimensions, and DPI resolution.",
      },
      {
        heading: "How to Check Image Size & Dimensions on Android",
        body: "On Android smartphones (Samsung, Xiaomi, Google Pixel, OnePlus):\n1. Native Gallery: Open the photo in your phone's Gallery, swipe up on the image or tap the 'Details' / 'Info' (i) icon in the menu.\n2. File Info Display: The details sheet shows the file name, storage size (e.g. 2.4 MB), resolution (e.g. 12 MP), and exact pixel dimensions (e.g. 3024 × 4032 px).\n3. Google Photos: In Google Photos, open the picture and swipe up. The metadata section shows file size, resolution, and dimensions.",
      },
      {
        heading: "How to Check Image Dimensions on iPhone (iOS)",
        body: "On iPhone and iPad running iOS 15 or later:\n1. Apple Photos App: Open the photo and tap the 'Info' button (the lowercase 'i' inside a circle at the bottom of the screen), or swipe up on the image.\n2. Read Technical Details: The info panel displays the exact camera model, lens, ISO, file format (HEIC or JPEG), file size in MB/KB, and pixel dimensions (e.g., 12 MP · 3024 × 4032).",
      },
      {
        heading: "How to Check Image Size Online Without Uploading (Appliory)",
        body: "If you are on a restricted computer, public terminal, or mobile device, or need to verify whether files meet an exact upload limit, use Appliory's File Size Checker (appliory.tech/tools/file-size-checker). Simply drag or select your files: the tool instantly calculates exact bytes, KB, and MB locally inside your web browser. Enter your portal's limit (e.g. 2 MB or 500 KB) to see a green compliance pass or red warning immediately — with 100% privacy and zero file uploads.",
      },
      {
        heading: "How to Resize Image to Exact Pixels",
        body: "If your image has the wrong dimensions (for example, you need 600×600 px for a visa or 250×250 px for an ID portal), use Appliory's Image Resizer (appliory.tech/tools/image-resizer). Enter your desired width and height in pixels, lock the aspect ratio to prevent stretching, and download your resized JPG, PNG, or WebP file. If the file is still too heavy after resizing, use Appliory's Image Compressor to reduce the storage size to 20KB, 50KB, or 100KB.",
      },
      {
        heading: "What to Do if Your Image Is Too Large",
        body: "If Appliory's File Size Checker shows your image exceeds the portal's limit, the fix depends on how much over the limit it is. If your photo is 30KB but the limit is 20KB, use Appliory's Compress Image to 20KB tool — it will hit the target precisely. If your photo is 500KB and the limit is 50KB, first resize the pixel dimensions to match the required size (e.g. 600×600) using the Image Resizer, then compress. If your image is a large PNG, convert it to JPEG — PNG lossless compression cannot reach the small file sizes that JPEG achieves. The workflow is: check size → identify whether it is a pixel dimension problem or a file size problem → use the appropriate Appliory tool → re-check to confirm compliance.",
      },
    ],
    faqs: [
      [
        "How do I know how many pixels my photo is without software?",
        "Use Appliory's Image Resizer online — when you upload any image, it shows the original pixel dimensions (width × height) before you make any changes. No software installation is needed. Alternatively, right-click the image on Windows and select Properties → Details to see dimensions.",
      ],
      [
        "Why does my portal show a different file size than what Windows shows?",
        "Some portals measure file size using decimal megabytes (1 MB = 1,000,000 bytes), while Windows uses binary megabytes (1 MB = 1,048,576 bytes). This creates a small difference. For example, a 2.0 MB file by portal standards is 1.907 MB by Windows standards. Appliory shows the exact byte count so you can compare against either measurement system.",
      ],
      [
        "Can I check image size on mobile without an app?",
        "Yes. Appliory's File Size Checker works in any mobile browser — Chrome on Android or Safari on iPhone. Simply open the tool, tap the upload area, select your image from your phone's gallery, and get the instant file size in KB and MB. No app download required.",
      ],
      [
        "What is the difference between file size and image size?",
        "File size is how much disk space the image takes up (measured in KB or MB). Image size or dimensions refers to the width and height in pixels. A large-dimension image (e.g. 4000×3000 pixels) has a large file size. But you can also have a small-dimension image (e.g. 100×100 pixels) with a small file size. File size and dimensions are related but are not the same measurement.",
      ],
    ],
    relatedTool: {
      label: "File Size Checker — Free Tool",
      href: "/tools/file-size-checker",
    },
  },
  {
    slug: "ppsc-fpsc-document-requirements-complete-guide",
    title: "PPSC & FPSC Online Application Document Requirements — Complete Guide 2026",
    metaTitle: "PPSC & FPSC Document Requirements for Online Applications 2026",
    metaDescription:
      "Complete guide to PPSC and FPSC online application document requirements. Learn exact photo size, signature size, challan format, and file size limits for government job portals in Pakistan.",
    category: "Government Jobs",
    tag: "PPSC · FPSC · Government Jobs",
    date: "2026-11-03",
    readTime: "7 min read",
    intro:
      "Applying for a government job through PPSC (Punjab Public Service Commission) or FPSC (Federal Public Service Commission) requires preparing several digital documents to exact specifications. Many candidates' applications are flagged because their photos exceed the stated portal ceiling — for example, uploading a file larger than 25KB for PPSC or 30KB for FPSC. Preparing documents to the correct size, dimensions and format in advance prevents last-minute rejections. This complete guide covers every document requirement so you can prepare your application correctly the first time.",
    keywords: [
      "ppsc document requirements",
      "fpsc application documents",
      "ppsc photo size requirements",
      "ppsc challan compress 25kb",
      "ppsc image resize",
      "ppsc photo resizer online free",
      "ppsc picture size in kb",
      "fpsc photo size 20kb",
      "ppsc signature size online",
      "only passport size (less than 250 pixel width and height ) file are accepted",
      "ppsc photo requirements",
      "government job portal document requirements",
      "compress image for government job portal",
      "ppsc application photo format",
      "fpsc document size requirements",
      "ppsc photo jpeg format",
      "how to prepare documents for ppsc application",
      "ppsc cnic scan requirements",
      "fpsc signature size online",
      "nts document requirements",
      "ppsc degree scan size",
      "government job application document checklist pakistan",
    ],
    sections: [
      {
        heading: "Overview of PPSC and FPSC Document Requirements",
        body: "PPSC (Punjab Public Service Commission) and FPSC (Federal Public Service Commission) are Pakistan's two primary public service recruitment bodies. While both evaluate candidates for competitive positions, their online application portals enforce different technical document requirements. PPSC application procedures specify separate upload limits (photographs and CNIC front images under 25KB, with 20KB presets widely used to stay comfortably under limits). FPSC requires candidate photographs to be under 30KB in JPEG format, and verifies examination fees electronically via PSID/1Link numbers. Always verify your active advertisement and upload-screen instructions before preparing files.",
      },
      {
        heading: "PPSC Photo Requirements — Exact Specifications",
        body: "PPSC profile photos must be a recent, clear passport-style photograph in JPEG format. Available PPSC guidelines state uploaded photographs and CNIC front images should be under 25KB. Image dimensions are typically requested under 250×250 pixels. If you see an upload alert, adjust dimensions to under 250×250 px and compress to under 20KB–25KB. The photo must show a clear front view with a plain light background.",
      },
      {
        heading: "FPSC Photo & Fee Verification Guidelines",
        body: "FPSC online job applications require candidates to upload a clear passport photograph in JPG/JPEG format under 30KB. Unlike older manual workflows, FPSC now primarily verifies fees through electronic 1Link PSID numbers generated during the application process, or through National Bank of Pakistan treasury receipts. Retain your stamped receipt or transaction reference for verification at the examination hall.",
      },
      {
        heading: "Fee Payment & Challan Verification Details",
        body: "Both PPSC and FPSC have largely modernized fee verification with electronic payment options (such as ePay Punjab for PPSC and 1Link PSID for FPSC). When paying via manual National Bank challan (Form 32-A) and an image attachment is requested, the scan must be under 25KB in JPEG format with the cashier's stamp, deposit ID, and date clearly readable. Crop out unnecessary blank margins before compressing.",
      },
      {
        heading: "Signature Guidelines for Online Applications",
        body: "Digital signatures should be clean scans or photos of your handwritten signature on unlined white paper. Requirements vary across portals: many request JPEG images under 20KB to 50KB in a horizontal rectangular aspect ratio. Cropping tightly around the signature ink before compressing ensures crisp lines and high legibility without blurry artifacts.",
      },
      {
        heading: "CNIC (National Identity Card) Scan Requirements",
        body: "Most PPSC and FPSC applications require a scan or photo of both sides of your CNIC. The common requirement is JPEG format under 200KB to 500KB (this limit is more relaxed than photos and signatures). The CNIC image must be clear enough that all printed information — name, father's name, date of birth, CNIC number, and date of issue/expiry — is readable. If your CNIC scan is too large, Appliory's File Size Checker can tell you the exact current size, and the Image Compressor can reduce it to any target. For CNIC scans, do not compress aggressively — the text must remain legible. A target of 150KB to 200KB is usually safe for maintaining clarity while meeting portal limits.",
      },
      {
        heading: "Educational Certificate and Degree Requirements",
        body: "When PPSC or FPSC requires educational document uploads, the requirements are typically less strict in terms of pixel dimensions but still have file size limits. Certificates and degrees are usually acceptable as PDF files (which preserves the original document quality better than a photo) or as JPEG scans under 500KB to 2MB. For PDF documents, use Appliory's PDF Page Counter to verify the page count matches the requirement. If you have a multi-page degree transcript that must be a single PDF under 2MB, check the file size with Appliory's File Size Checker. For scanned certificates, ensure all text — university name, degree title, roll number, and date of issuance — is clearly readable.",
      },
      {
        heading: "Common Application Errors and How to Fix Them",
        body: "The most common technical errors during online applications are entirely preventable. File size exceeded: your photo is over the required limit — use Appliory's compression tools with the preset targets. Invalid file format: you uploaded a PNG or PDF when JPEG is required — use Appliory to export as JPEG. Image dimensions too large: your photo is 1200×1200 pixels but only up to 250×250 is accepted — use the Image Resizer to set exact pixel dimensions. Session timeout: applications should ideally be prepared before starting the portal form — have all documents ready in a folder before you begin filling.",
      },
    ],
    faqs: [
      [
        "What is the PPSC photo size in KB?",
        "PPSC guidelines specify candidate photos and CNIC front images under 25KB in JPEG format. Using Appliory's 20KB or 25KB preset ensures your photo meets this limit with clear facial details.",
      ],
      [
        "Can I submit a digital CNIC photo instead of a scanned copy?",
        "Most PPSC and FPSC portals accept a clear photograph of your CNIC taken with a mobile phone, as long as the image is sharp, all text is readable, and the file meets the size and format requirements. A flatbed scanner produces better quality, but a phone photo taken in good lighting is generally acceptable.",
      ],
      [
        "What bank can I use to pay PPSC application fee?",
        "PPSC designates specific banks for fee payment, which are listed in each job advertisement. National Bank of Pakistan (NBP) is the most commonly used bank. The challan form is downloaded from the PPSC website and deposited at the specified bank. Always check the specific job advertisement for the authorized bank and fee amount.",
      ],
      [
        "How long does it take to prepare documents for a PPSC application?",
        "With the right tools, preparing all documents takes 15–30 minutes. The process is: compress your photo to 20KB (2 minutes), compress your challan to 25KB (3–5 minutes including cropping), compress your signature to 20KB (2–3 minutes), verify all document sizes with the File Size Checker (1 minute), then start the application form with all files ready.",
      ],
      [
        "Does Appliory upload my CNIC or personal documents to any server?",
        "No. Appliory processes all files using browser-based technology — HTML5 Canvas for images and PDF.js for PDFs. Your CNIC, challan, photo, and signature never leave your device. The processing happens inside your browser's local memory, and files are cleared when you close or refresh the tab.",
      ],
    ],
    relatedTool: {
      label: "Compress Photo to 20KB for PPSC/FPSC",
      href: "/tools/compress-image-to-20kb",
    },
  },
  {
    slug: "how-to-convert-pdf-table-to-excel",
    title: "How to Convert a PDF Table to Excel Online Free",
    metaTitle: "How to Convert PDF Table to Excel Online Free | Appliory",
    metaDescription:
      "Step-by-step guide to convert PDF tables to Excel XLSX or CSV online. Works for payroll PDFs, bank statements and data tables. Free, private, no upload required.",
    category: "PDF Tools",
    tag: "PDF · Excel · Spreadsheet",
    date: "2026-11-28",
    readTime: "5 min read",
    intro:
      "Extracting a table from a PDF into Excel is one of the most common document tasks in professional and academic work. This guide explains how to do it online for free using Appliory’s PDF to Excel Converter, what types of PDFs work, and what to expect from the output.",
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
        body: "Before converting, identify your PDF type. A text-based PDF contains selectable, copyable text — these work with Appliory’s converter. A scanned PDF is essentially an image of a document with no selectable text layer. Scanned PDFs cannot be converted without OCR (Optical Character Recognition) software. To test: open your PDF, try to click and select a word. If you can highlight individual characters, it is text-based and ready to convert.",
      },
      {
        heading: "How to Convert a PDF Table to Excel — Step by Step",
        body: "Go to appliory.tech/tools/pdf-to-excel. Upload your PDF by clicking the upload area or dragging the file in. Appliory reads the text content of your PDF locally in your browser and identifies table structures. Select Excel XLSX or CSV as your output format. Click Convert and download your file. The entire process runs in your browser — your PDF is never sent to a server.",
      },
      {
        heading: "Payroll and Bank Statement Conversion",
        body: "Payroll PDFs and bank statement PDFs are common use cases. These documents typically contain structured tabular data: dates, amounts, descriptions and reference numbers. Appliory’s converter extracts rows and columns and writes them to an XLSX file. Important: some payroll and bank PDFs use font tricks or non-standard table structures that may not extract perfectly. Always review your output file before using it.",
      },
      {
        heading: "Preserving Leading Zeros in Excel",
        body: "A common problem when converting employee IDs, account numbers or reference codes is that Excel removes leading zeros (e.g., 00123 becomes 123). Appliory’s export preserves leading zeros by formatting those cells as text. If you open the XLSX in Excel and still see the numbers drop zeros, right-click the column, choose Format Cells, and set the format to Text before pasting data.",
      },
      {
        heading: "Multi-Page Tables",
        body: "If your table spans multiple PDF pages, Appliory attempts to merge the rows into a single continuous table in the output. The result depends on how consistently the PDF is formatted. Tables with headers repeated on each page may show duplicate header rows in the output — these can be deleted manually in Excel after conversion.",
      },
      {
        heading: "What Cannot Be Converted",
        body: "Scanned PDFs (images of documents) have no text layer and cannot be converted without OCR. Password-protected PDFs cannot be opened without unlocking them first. PDFs with complex merged cells, diagonal text, or graphical tables embedded as images may not extract accurately. For these cases, manual copy-paste or a dedicated OCR application is required.",
      },
    ],
    faqs: [
      [
        "Does this work with scanned PDFs?",
        "No. Scanned PDFs are images and have no selectable text. Appliory’s converter requires a text-based PDF. Try selecting text in your PDF first — if you cannot highlight individual characters, the PDF is scanned and you will need OCR software.",
      ],
      [
        "What formats can I export to?",
        "Appliory exports to XLSX (Excel) and CSV. XLSX preserves cell formatting and is compatible with Microsoft Excel, Google Sheets and LibreOffice Calc. CSV is a plain-text format suitable for importing into databases or other tools.",
      ],
      [
        "Is my PDF uploaded to a server?",
        "No. All processing runs locally in your browser. Your PDF is never transmitted to Appliory’s servers.",
      ],
      [
        "Why are some columns merged or misaligned in the output?",
        "PDF files do not store tables as structured data — they store positioned text characters. The converter infers column boundaries from text positions. Complex table layouts with merged cells or irregular spacing may not convert perfectly. Post-conversion cleanup in Excel is sometimes needed.",
      ],
    ],
    relatedTool: {
      label: "PDF to Excel Converter — Free & Private",
      href: "/tools/pdf-to-excel",
    },
  },
  {
    slug: "how-to-make-passport-photo-online-free",
    title: "How to Make a Passport Photo Online Free",
    metaTitle: "How to Make a Passport Photo Online Free | Appliory",
    metaDescription:
      "Step-by-step guide to making passport and visa photos online free: US 2×2, UK 35×45mm, NADRA Pak-Identity. No upload, no account, 100% private.",
    category: "Image Tools",
    tag: "Passport · Visa · Photo",
    date: "2026-11-28",
    readTime: "5 min read",
    intro:
      "Passport and visa photos must meet strict dimension and format requirements that vary by country and application type. This guide explains how to create a correctly sized passport photo online for free using Appliory’s Passport Photo Maker, and what specifications to check before submitting.",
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
        body: "Requirements vary significantly by country and program. US DS-160 digital photos require a square format from 600×600 to 1200×1200 pixels in JPEG under 240KB. The US Diversity Visa (DV Lottery) requires exactly 600×600 pixels under 240KB. UK digital passport and visa applications require at least 600×750 pixels (file size 50KB–10MB for passports, up to 6MB for visas). Pakistan NADRA Pak-Identity requires exactly 350×467 pixels under 3MB. For physical prints, the standard 35×45mm format (413×531 px at 300 DPI) is used in the UK, Schengen countries and many Asian nations. Always verify the specific requirements of your issuing authority before submitting.",
      },
      {
        heading: "How to Use Appliory’s Passport Photo Maker",
        body: "Go to appliory.tech/tools/passport-photo-maker. Click the upload area and select your portrait photo. Choose your preset from the dropdown: US DS-160, US Diversity Visa, UK Digital Passport, UK Visa Digital, Pak-Identity, or 35×45mm Print. Appliory resizes your photo to the exact pixel dimensions and exports it as JPEG. Download your formatted photo. The entire process runs in your browser — your photo is never uploaded to any server.",
      },
      {
        heading: "What Makes a Good Source Photo",
        body: "Start with the clearest photo possible: taken in good natural or even lighting, against a plain white or light grey background, with your face fully visible and centered, eyes open and looking directly at the camera, with a neutral expression. The better your source photo, the better the formatted output. Appliory resizes and crops your photo to the required dimensions but does not alter facial features, lighting, or background color.",
      },
      {
        heading: "35×45mm vs 2×2 Inch: What Is the Difference?",
        body: "35×45mm is the standard for physical print submissions in the UK, Schengen visa applications, and many Asian countries. At 300 DPI it corresponds to 413×531 pixels. The 2×2 inch (51×51mm) format is used for US physical passport prints. These two are not interchangeable — always check which applies to your submission. For digital uploads, pixel dimensions and file size are what matter, not the physical print size.",
      },
      {
        heading: "Important Limitations",
        body: "Appliory’s Passport Photo Maker resizes and reformats pixel dimensions only. It does not automatically crop your face, detect facial landmarks, change background color, or guarantee biometric acceptance. The formatted photo must still meet your authority’s requirements for head framing, eye position, expression, background, and lighting. Always review the output carefully and compare it against your authority’s official sample photos before submitting.",
      },
    ],
    faqs: [
      [
        "What size is a 2×2 passport photo in pixels?",
        "A US 2×2 inch passport photo at 300 DPI is 600×600 pixels. For the DS-160 digital application, any square from 600×600 to 1200×1200 pixels is accepted in JPEG format under 240KB.",
      ],
      [
        "What is the NADRA passport photo size in Pakistan?",
        "NADRA Pak-Identity requires exactly 350×467 pixels in JPEG format with a file size under 3MB. This is different from the 35×45mm physical print standard.",
      ],
      [
        "Is 35×45mm accepted for all countries?",
        "No. 35×45mm is a common physical print size for UK, Schengen and many Asian countries, but it is not universal. US digital applications require a square format. Always check the specific official requirements of your destination country.",
      ],
      [
        "Does Appliory upload my photo?",
        "No. Your photo is processed entirely in your browser using JavaScript. It is never sent to Appliory’s servers.",
      ],
    ],
    relatedTool: {
      label: "Passport Photo Maker — Free & Private",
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
    tag: "Image Compression · Quality",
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
        body: "JPEG compression works by reducing the precision of color data in areas where your eye is less sensitive to detail. At high quality settings (above 80%) the reduction is nearly invisible. At very low quality settings (below 30%) compression artifacts appear as blotchy patches around edges and text. PNG compression is lossless — it encodes the image more efficiently but never discards pixel data, so PNG files cannot be compressed as aggressively as JPEG for the same quality level.",
      },
      {
        heading: "PNG vs JPEG: Which Format Should You Use?",
        body: "If your image has text, sharp lines, diagrams, or transparent areas, PNG preserves them without artifacts. If your image is a photograph (portraits, landscapes, colorful scenes), JPEG achieves much smaller files at similar visual quality. For application portals with strict KB limits, convert PNG photos to JPEG first — this alone can reduce file size by 60–80%. Appliory automatically converts PNG to JPEG when compressing to KB targets.",
      },
      {
        heading: "What ‘Without Losing Quality’ Actually Means",
        body: "In practical terms, ‘without losing quality’ means the compressed image looks acceptable for its intended purpose: readable, recognizable, and not visibly degraded. For a government job portal or scholarship form, an applicant portrait at 20KB should still clearly show your face and expression. At 50KB it can retain facial details clearly. No compression tool makes a 2MB photo become 10KB without noticeable quality loss.",
      },
      {
        heading: "How to Get the Best Result with Appliory",
        body: "Go to appliory.tech/tools/image-compressor. Upload your JPEG or PNG photo. Set your target size (20KB, 50KB, 100KB, 200KB, or custom). Appliory progressively reduces JPEG quality and pixel dimensions together to reach the target. Preview the result before downloading — if detail loss is unacceptable, try a slightly higher target. For extreme limits like 20KB, the final quality depends heavily on the original image dimensions: a photo cropped tightly around the subject compresses much better than a wide-angle shot.",
      },
      {
        heading: "Tips for Best Quality at a Tight KB Limit",
        body: "Start with the highest-quality JPEG original you have. Crop the image to remove unnecessary background before compressing. For portrait photos, tight face crops compress better than full-body shots. Ensure good lighting in the original — dark or grainy photos compress worse. Avoid re-compressing an already compressed JPEG, which introduces additional artifacts. If your photo is a PNG, let Appliory convert it to JPEG as part of the compression.",
      },
    ],
    faqs: [
      [
        "What is the best free image compressor online?",
        "Appliory’s Image Compressor is free, runs entirely in your browser with no uploads, and lets you set a custom KB target with a live preview of the compressed result.",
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
      label: "Free Image Compressor — Compress JPG, PNG & WebP to KB",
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
    tag: "PDF · Page Counter",
    date: "2026-11-28",
    readTime: "4 min read",
    intro:
      "Many application portals, universities, and employers set strict page limits for submitted documents: a CV limited to 2 pages, a research proposal capped at 10, a statement of purpose at 1 page. Appliory’s free PDF Page Counter lets you check page counts instantly without uploading your documents.",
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
        body: "Many institutions enforce strict page limits: HEC scholarship research proposals often cap at 10 pages, university SOP forms at 1–2 pages, and many CV screening systems prefer 2-page CVs. Submitting a document with the wrong page count can lead to automatic rejection or penalization. Verifying your page count before submission is a simple check that prevents avoidable errors.",
      },
      {
        heading: "How to Count Pages with Appliory",
        body: "Go to appliory.tech/tools/pdf-page-counter. Click the upload area and select your PDF file or multiple PDF files at once. Appliory reads each file locally in your browser using PDF.js and displays the exact page count, number of text pages, and number of image-only pages for each file. No data is transmitted to any server.",
      },
      {
        heading: "Checking Multiple PDFs at Once",
        body: "If your application includes multiple documents — a CV, a statement of purpose, reference letters, and a research proposal — you can load all of them into Appliory simultaneously and review page counts for each in a single session. This saves time compared to opening each file separately.",
      },
      {
        heading: "Using the Page Limit Checker",
        body: "Appliory’s page counter also includes a page limit checker: enter the maximum page count specified by your institution (e.g. 10 pages) and Appliory highlights which files exceed the limit. This is particularly useful for research proposals, grant applications, and scholarship documents where multiple files must each meet separate page ceilings.",
      },
      {
        heading: "Document Summary Feature",
        body: "In addition to page counts, Appliory can generate a brief extractive summary of your PDF’s text content. This summary is produced locally by selecting representative sentences from each page — no AI model and no server are involved. It is useful for quickly reviewing what content is on each page, especially for large multi-page documents. Note: pages with no selectable text (scanned images) cannot be summarized and are flagged for manual review.",
      },
    ],
    faqs: [
      [
        "How do I count the pages in a PDF without opening it?",
        "Use Appliory’s PDF Page Counter at appliory.tech/tools/pdf-page-counter. Select the PDF file and the exact page count is displayed instantly without you needing to scroll through the document.",
      ],
      [
        "Can I count pages in multiple PDFs at once?",
        "Yes. Appliory lets you load multiple PDF files in a single session and displays the page count for each file individually.",
      ],
      [
        "Does a page with only an image count as a page?",
        "Yes. All pages in the PDF — whether they contain text, images, or both — are counted. Appliory additionally shows how many pages contain extractable text and how many are image-only.",
      ],
      [
        "Is my PDF uploaded to a server?",
        "No. Appliory reads your PDF entirely within your browser using PDF.js. The file is never transmitted to our servers.",
      ],
    ],
    relatedTool: {
      label: "PDF Page Counter — Free Online",
      href: "/tools/pdf-page-counter",
    },
  },

];
