export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  proTip?: string;
  codeExample?: {
    label: string;
    content: string;
  };
}

export interface ArticleTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleHowToStep {
  name: string;
  text: string;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface SeoArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  wordCount: number;
  publishedAt: string;
  updatedAt: string;
  targetKeywords: string[];
  keyTakeaways: string[];
  comparisonTable: ArticleTable;
  howToTitle: string;
  howToSteps: ArticleHowToStep[];
  sections: ArticleSection[];
  faqs: ArticleFaq[];
  relatedSlugs: string[];
}

export const SEO_ARTICLES: SeoArticle[] = [
  // ============================================================================
  // ARTICLE 1
  // ============================================================================
  {
    slug: "best-offline-invoice-and-resibo-maker-app-philippines-2026",
    title:
      "Best Offline Invoice & Digital Resibo Maker App in the Philippines (2026 Complete Guide)",
    excerpt:
      "An in-depth 2026 guide comparing offline-first invoicing vs. cloud-only billing tools and manual paper receipt books for Filipino freelancers, online sellers, contractors, and SMEs.",
    category: "Philippines Business Guide",
    readTime: "12 min read",
    wordCount: 1650,
    publishedAt: "2026-11-20",
    updatedAt: "2026-11-28",
    targetKeywords: [
      "invoice maker philippines",
      "resibo maker app",
      "offline invoice app ph",
      "digital resibo philippines",
      "best billing app philippines",
      "free receipt generator philippines",
      "small business billing app ph",
    ],
    keyTakeaways: [
      "Create numbered Invoices (INV-), Official Receipts (OR-), and Price Quotations (QT-) 100% offline with zero Wi-Fi or mobile data required.",
      "Export crisp 300 DPI PNG receipt cards for Facebook Messenger, Viber, and WhatsApp alongside vector A4 PDFs and 58mm/80mm thermal POS layouts.",
      "Eliminate floating-point rounding bugs with deterministic Decimal arithmetic for Philippine Peso (₱ PHP), 12% VAT (inclusive or exclusive), and 16 international currencies.",
      "Protect sensitive business revenue inside a hardware-backed SQLCipher AES-256 local vault with Biometric App Lock and 1-tap Eye amount masking.",
    ],
    comparisonTable: {
      caption:
        "Comparison: Paktura Offline-First Billing vs. Cloud-Only Apps vs. Manual Paper Resibo Books",
      headers: [
        "Capability / Feature",
        "Paktura (Offline-First Vault)",
        "Typical Cloud-Only Invoice Apps",
        "Manual Carbon Paper Resibo Book",
      ],
      rows: [
        [
          "Works Without Internet / Weak Data",
          "100% Offline creation, calculation, PDF & 300 DPI PNG export",
          "Fails or spins endlessly when signal drops",
          "Works offline, but slow & prone to handwriting errors",
        ],
        [
          "Messenger & Viber Share Format",
          "Dedicated 300 DPI PNG + 4:5 Social Seller Card + Vector PDF",
          "Usually email links or A4 PDFs that require external viewers",
          "Blurry camera photo of handwritten paper slip",
        ],
        [
          "58mm & 80mm Thermal POS Printing",
          "Built-in 58mm & 80mm continuous roll layouts on Free Plan",
          "Rarely supported or requires paid POS add-ons",
          "Not supported",
        ],
        [
          "Financial Math & 12% VAT Accuracy",
          "Exact Decimal/Rational math (Tax Inclusive, Exclusive, or None)",
          "Varies; often locked to US sales tax conventions",
          "Manual calculator math — high risk of addition errors",
        ],
        [
          "Data Privacy & Encryption",
          "256-bit AES SQLCipher local vault + Biometric Lock + Eye Toggle",
          "Plaintext records stored on third-party foreign servers",
          "Physical booklet can be lost, damaged, or read by anyone",
        ],
        [
          "Philippine Pricing",
          "Free Plan forever · Paktura Pro at ₱99/month",
          "Typically $15–$35 USD/month (₱880–₱2,050/month)",
          "₱50–₱150 per booklet + hours of manual bookkeeping",
        ],
      ],
    },
    howToTitle:
      "How to Set Up Your Offline Invoice & Digital Resibo System in Paktura",
    howToSteps: [
      {
        name: "Install Paktura & Configure Your Business Profile",
        text: "Open Paktura and go to Settings → Business Profile. Enter your business or freelance trade name, phone, email, address, and optional TIN / Tax ID label. Upload your shop logo and draw your authorized signature on the touch canvas.",
      },
      {
        name: "Save Your Default GCash, Maya & Bank Payment Blocks",
        text: "Navigate to Catalog → Payment Blocks and tap (+). Save your GCash number, Maya wallet, BPI, BDO, or UnionBank account details and toggle 'Use as default payment block' so every invoice includes your payment instructions automatically.",
      },
      {
        name: "Populate Your Product & Service Catalog",
        text: "In Catalog → Items & Services, add your most frequently billed items, hourly retainers, or delivery packages with their unit price and SKU/unit (e.g., pcs, hrs, box, lot).",
      },
      {
        name: "Create Your First Invoice, Official Receipt, or Quotation in 3 Taps",
        text: "Tap the center (+) button on the Home screen, choose New Invoice, Official Receipt, or Quotation, select your client and catalog items, and tap Preview & Export.",
      },
      {
        name: "Choose Your Template, Brand Color & Export Format",
        text: "On the live Document Preview screen, swipe across the 9 templates and 12 brand color presets (or enter a custom #HEX code), then tap Share Image (300 DPI PNG), Export PDF, or Print.",
      },
    ],
    sections: [
      {
        id: "why-cloud-only-invoice-apps-fail-ph",
        heading:
          "1. Why Foreign Cloud-Only Invoice Apps Fail Filipino Small Businesses",
        paragraphs: [
          "Most invoicing software ranked on global tech blogs was engineered for desktop office workers in North America or Western Europe where gigabit Wi-Fi is guaranteed and customers pay via automated credit card links. In the Philippines, daily commerce looks very different. Whether you are running a thriving Facebook and TikTok online shop in Quezon City, managing a construction or aircon service team in Cavite, operating a pop-up food booth in Cebu IT Park, or freelancing from a café in Siargao, mobile data connectivity fluctuates constantly.",
          "When a cloud-only billing app loses connection inside a mall basement, a gated subdivision, or during peak evening network congestion, the app freezes. You cannot load your client directory, you cannot save a draft invoice, and you cannot generate a receipt while your customer is waiting right in front of you or on Facebook Messenger.",
          "At the other extreme, relying on manual carbon-copy paper receipt books (papel na resibo) or makeshift mobile spreadsheet screenshots creates a hidden tax on your productivity. Handwriting twenty order slips a day leads to arithmetic mistakes on discounts and shipping fees, illegible totals, lost carbon copies, and zero visibility into which clients still owe you money at the end of the month.",
        ],
        proTip:
          "Paktura bridges this gap with an offline-first architecture: every screen, calculation, PDF vector generator, and 300 DPI PNG rasterizer runs natively on your phone's processor with zero network latency, then syncs encrypted snapshots to the cloud in the background whenever Wi-Fi returns.",
      },
      {
        id: "core-pillars-of-paktura",
        heading:
          "2. The 6 Core Pillars That Make Paktura the #1 Billing App in the Philippines",
        paragraphs: [
          "Paktura (package ID: ph.paktura.invoice.receipt.resibo) was architected from day one around the real billing workflows of Filipino entrepreneurs, Virtual Assistants (VAs), creative agencies, wholesale suppliers, and micro-SMEs. Instead of forcing you through twenty accounting ledger fields, Paktura focuses on speed, clarity, and buyer trust.",
          "Every feature inside the app is designed so you can go from a customer inquiry to a branded, mathematically verified billing document in under 30 seconds:",
        ],
        bullets: [
          "Unified Lifecycle for Quotations (QT-), Invoices (INV-), and Official Receipts (OR-): Draft a price quotation first, convert it to an active invoice in one tap when approved, and convert the invoice into a paid Official Receipt with an atomic sequence number the moment payment clears.",
          "Dual Rendering Engine (300 DPI PNG + Vector PDF): Export high-density 300 DPI PNG images optimized for Facebook Messenger, Viber, Instagram DM, and WhatsApp, or generate multi-page A4 vector PDFs for corporate procurement teams.",
          "9 Studio & Thermal POS Templates: Switch live on the preview screen between Modern Minimal, Classic Corporate, Social Seller Card (4:5), Thermal 58mm, Thermal 80mm, and 4 Paktura Pro layouts (Executive Split, Creative Studio, Compact Ledger, Proposal Sheet).",
          "Deterministic Decimal Financial Engine: Computes subtotals, percentage or fixed discounts, tax-inclusive or tax-exclusive VAT (such as Philippine 12% VAT), shipping fees, and partial payments using exact base-10 Decimal math.",
          "17 Currencies with Live FX & Offline Caching: Default to Philippine Peso (₱ PHP) or switch in one tap to USD ($), EUR (€), GBP (£), SGD (S$), AUD (A$), JPY (¥), AED, KWD, BHD, CAD, MYR, THB, IDR, VND, KRW, or INR.",
          "Defense-in-Depth SQLCipher AES-256 Security: Your entire local SQLite database is encrypted at rest using 256-bit AES keys stored in the Android Keystore or iOS Keychain, reinforced by Biometric App Lock and the 1-tap Eye amount privacy toggle.",
        ],
      },
      {
        id: "exact-philippine-tax-and-discount-math",
        heading:
          "3. How Paktura Handles Philippine 12% VAT, Discounts & Shipping Without Rounding Errors",
        paragraphs: [
          "One of the most common complaints against generic receipt apps is penny rounding discrepancies. Standard mobile apps often use IEEE 754 floating-point numbers (double), where simple operations like 0.1 + 0.2 evaluate to 0.30000000000000004. Across a 15-item wholesale invoice with a 5% discount and 12% VAT, floating-point drift can cause your printed total to be off by several centavos—raising red flags with corporate accounting departments.",
          "Paktura eliminates floating-point math completely. All currency values are stored in integer minor units (centavos) and processed using arbitrary-precision Decimal and Rational arithmetic with half-up rounding applied only at well-defined display boundaries.",
          "Furthermore, Paktura supports all three tax calculation modes used across Philippine commerce:",
        ],
        bullets: [
          "No Tax (Non-VAT / Freelance Gross Billing): Net Subtotal minus Discount plus Shipping equals Grand Total. Ideal for non-VAT registered small sellers and direct service providers.",
          "Tax Exclusive (+12% VAT Added on Top): Tax is calculated on the discounted taxable base (Net = Subtotal − Discount; Tax = Net × 12%; Grand Total = Net + Tax + Shipping). Common for B2B agency retainers and commercial contractors.",
          "Tax Inclusive (12% VAT Already Included in Item Prices): Paktura back-calculates the embedded VAT component using the exact rational formula Tax = Net − (Net ÷ 1.12) so your buyer sees the exact VAT breakdown without increasing the quoted retail price.",
        ],
        codeExample: {
          label: "Example: Tax-Inclusive vs. Tax-Exclusive Calculation on a ₱11,200.00 Order",
          content: `Scenario A — Tax Inclusive (12% VAT included in retail price):
  Item Subtotal:        ₱11,200.00
  Less Discount:             ₱0.00
  Net Taxable Amount:   ₱10,000.00
  Included 12% VAT:      ₱1,200.00  [Calculated as ₱11,200 − (₱11,200 ÷ 1.12)]
  Grand Total Due:      ₱11,200.00

Scenario B — Tax Exclusive (+12% VAT added to base price):
  Item Subtotal:        ₱10,000.00
  Plus 12% VAT:          ₱1,200.00  [Calculated as ₱10,000 × 0.12]
  Grand Total Due:      ₱11,200.00`,
        },
      },
      {
        id: "who-uses-paktura-in-the-philippines",
        heading:
          "4. Real-World Workflows: How Different Filipino Businesses Use Paktura Every Day",
        paragraphs: [
          "Because Paktura combines social-chat PNG cards, formal corporate A4 PDFs, and 58mm/80mm thermal rolls in a single app, it adapts effortlessly to different industries across the Philippines:",
        ],
        bullets: [
          "Facebook, Instagram & TikTok Online Sellers: Use AI Paste Order (Pro) to turn messy buyer chat messages into an itemized invoice, preview it in the 4:5 Social Card template with their shop's custom #HEX color, and send a 300 DPI PNG receipt with GCash payment instructions directly in Messenger.",
          "Filipino Freelancers, Virtual Assistants & Creative Agencies: Bill foreign clients in USD, AUD, GBP, or EUR using the Executive Split or Creative Studio template, while tracking total monthly earnings converted automatically into Philippine Peso (₱ PHP) on the Home dashboard.",
          "Contractors, Catering, Events & Design Firms: Send a formal Quotation with a 'Client Approval (Conforme)' signature block, convert to an Invoice upon approval, record a 50% downpayment, and let Paktura's payment ledger track the remaining balance and due date alerts.",
          "Pop-Up Booths, Cafés, Delivery Vans & Sari-Sari / Retail Shops: Pair an affordable Bluetooth 58mm or 80mm thermal printer with Paktura's Thermal POS templates to print physical receipts on the spot without needing shop Wi-Fi.",
        ],
      },
      {
        id: "free-plan-vs-paktura-pro",
        heading:
          "5. Transparent Philippine Pricing: Free Plan vs. Paktura Pro (₱99/Month)",
        paragraphs: [
          "Unlike international SaaS tools that charge ₱1,000 to ₱2,000 per month and lock basic PDF exports behind a paywall, Paktura's Free Plan is genuinely built to support growing micro-businesses indefinitely. On the Free Plan, you get unlimited Official Receipts, unlimited Quotations, up to 2 Invoices per month, up to 2 saved clients, 5 core templates (including Thermal 58mm and 80mm), 6 brand color presets, all 17 currencies, reboot-persistent payment due alerts, encrypted .bak backups, and optional cloud sync.",
          "When your billing volume grows, upgrading to Paktura Pro for just ₱99/month unlocks Unlimited Invoices, Unlimited Saved Clients, all 9 templates (including Executive Split, Creative Studio, Compact Ledger, and Proposal Sheet), custom #HEX brand color picker, up to 150 AI Chat-to-Invoice & AI Payment Follow-Up assists per month, and a 100% Ad-Free workspace.",
        ],
        proTip:
          "You can start using Paktura immediately in Guest / Offline Mode without creating an account or entering any payment method.",
      },
    ],
    faqs: [
      {
        question: "Can I use Paktura without registering an email account?",
        answer:
          "Yes. Paktura supports full Guest / Offline Mode right out of the box. All your invoices, official receipts, quotations, clients, and catalog items are saved locally in your device's AES-256 SQLCipher encrypted database. You only need to sign in if you want automatic cross-device cloud backup or Paktura Pro AI features.",
      },
      {
        question: "Does Paktura work during brownouts or in areas with zero cellular signal?",
        answer:
          "Yes. Every core feature—creating documents, searching client history, calculating taxes and discounts, converting currencies with cached FX rates, generating vector PDFs, rasterizing 300 DPI PNGs, and printing to Bluetooth thermal printers—operates 100% offline.",
      },
      {
        question: "Are my invoices and receipts watermarked on the Free Plan?",
        answer:
          "Paktura includes a clean, minimal footer attribution on Free Plan documents so your invoices and official receipts still look completely professional when sent to clients. Upgrading to Paktura Pro unlocks 4 executive templates and custom #HEX brand colors.",
      },
      {
        question: "How do I back up my data if I buy a new phone?",
        answer:
          "You have two built-in options: (1) Sign in to Cloud Sync in Settings to automatically back up and restore your encrypted snapshot across devices, or (2) Tap 'Export .bak' in Settings to save a passphrase-encrypted PBKDF2 + AES-256-GCM backup file that you can restore offline on any new phone.",
      },
    ],
    relatedSlugs: [
      "how-to-send-300-dpi-png-receipts-messenger-viber-whatsapp",
      "invoice-vs-official-receipt-vs-quotation-philippines-guide",
      "why-offline-sqlcipher-encrypted-billing-beats-cloud-only-apps",
    ],
  },

  // ============================================================================
  // ARTICLE 2
  // ============================================================================
  {
    slug: "how-to-send-300-dpi-png-receipts-messenger-viber-whatsapp",
    title:
      "How Online Sellers Send Crisp 300 DPI PNG Receipts on Messenger, Viber & WhatsApp",
    excerpt:
      "Why ordinary phone screenshots turn blurry in Facebook Messenger and Viber—and how Paktura's 300 DPI PNG rendering engine and 4:5 Social Seller Card template build instant buyer trust.",
    category: "Social Commerce & Online Sellers",
    readTime: "10 min read",
    wordCount: 1480,
    publishedAt: "2026-11-21",
    updatedAt: "2026-11-28",
    targetKeywords: [
      "png receipt maker",
      "messenger receipt generator",
      "online seller resibo app",
      "digital receipt for facebook seller",
      "300 dpi receipt image",
      "viber invoice image philippines",
      "tiktok shop seller receipt template",
    ],
    keyTakeaways: [
      "Chat apps aggressively re-compress low-resolution phone screenshots, causing numbers, prices, and GCash digits to blur.",
      "Paktura renders every document as a vector layout first and rasterizes it at an exact 300 DPI PNG resolution inside a background isolate.",
      "The 4:5 Social Seller Card template is specifically proportioned for smartphone chat bubbles so buyers never have to pinch-and-zoom.",
      "Multi-page orders are automatically stitched vertically into one seamless high-resolution PNG image with a 16px visual page divider.",
    ],
    comparisonTable: {
      caption:
        "Technical Comparison: 300 DPI Paktura PNG vs. Phone Screenshot vs. Standard A4 PDF in Chat Apps",
      headers: [
        "Comparison Metric",
        "Paktura 300 DPI PNG (Social Card)",
        "Cropped Phone Screenshot",
        "A4 PDF Attachment in Chat",
      ],
      rows: [
        [
          "Effective Resolution & Sharpness",
          "300 DPI (~2480 × 3100 px) — razor-sharp typography after chat upload",
          "72–144 DPI screen capture — artifacts around small numbers",
          "Vector sharp, but cannot be previewed inline inside Messenger bubbles",
        ],
        [
          "Buyer Viewing Experience",
          "Opens instantly full-screen inside Messenger, Viber, or WhatsApp",
          "Shows phone battery bar, keyboard, or messy spreadsheet gridlines",
          "Forces buyer to download file and open an external PDF viewer app",
        ],
        [
          "Aspect Ratio on Mobile Screens",
          "Mobile-native 4:5 card ratio (or full A4 / Thermal width)",
          "Irregular crop ratio",
          "Wide A4 desktop page requiring horizontal scrolling on phones",
        ],
        [
          "Multi-Page Order Handling",
          "Automatically stitches multiple pages into one vertical PNG strip",
          "Requires taking 3–4 separate overlapping screenshots",
          "Multi-page document",
        ],
      ],
    },
    howToTitle:
      "How to Generate & Share a 300 DPI PNG Receipt for Facebook Messenger or Viber",
    howToSteps: [
      {
        name: "Create or Open Your Invoice, Receipt, or Quotation",
        text: "From the Paktura Home screen, tap an existing document or create a new Official Receipt / Invoice with your buyer's items, shipping fee, and GCash/Maya payment instructions.",
      },
      {
        name: "Select the 'Social Card' Template on the Preview Screen",
        text: "On the Document Preview screen, swipe the bottom template selector and tap 'Social Card' (designed with a 4:5 mobile aspect ratio and high-contrast total summary card).",
      },
      {
        name: "Match Your Shop's Brand Color Live",
        text: "Tap any of the 12 color swatches (or custom #HEX picker on Pro) right above the template bar to theme the header badge, total box, and status pill to your shop's aesthetic.",
      },
      {
        name: "Tap 'Share Image (PNG)' for Direct Messenger / Viber Dispatch",
        text: "Tap the primary 'Share Image (PNG)' button. Paktura rasterizes the vector document at 300 DPI in a background isolate and opens your phone's native share sheet so you can send it straight to Messenger, Viber, WhatsApp, or Instagram DM.",
      },
    ],
    sections: [
      {
        id: "why-screenshots-kill-conversion-in-ph-social-commerce",
        heading:
          "1. Why Blurry Screenshots Cost Filipino Online Sellers Sales & Buyer Trust",
        paragraphs: [
          "In the Philippines, conversational commerce is king. Whether you sell curated thrifted fashion (ukay-ukay), baked goods, custom mechanical keyboards, gadgets, motorcycle parts, or beauty products, over 80% of direct-to-consumer orders are negotiated and closed inside Facebook Messenger, Instagram DM, Viber communities, and WhatsApp.",
          "When a ready-to-pay customer messages you asking, 'Sis, pa-send po ng total bill with Lalamove shipping at GCash details,' the visual quality of what you send back determines how fast they transfer payment. When sellers send a hastily cropped screenshot of a Notes app or mobile Excel grid, two bad things happen:",
          "First, Messenger and Viber apply lossy JPEG compression to low-pixel-density screenshots. Thin digits like '3', '8', and '0' in your GCash number or total price become fuzzy, causing buyers to double-check or hesitate. Second, an unbranded screenshot looks indistinguishable from anonymous scam accounts, making first-time buyers nervous about sending money upfront.",
        ],
      },
      {
        id: "how-paktura-300-dpi-png-engine-works",
        heading:
          "2. Inside Paktura's Dual Vector-to-300-DPI PNG Rendering Engine",
        paragraphs: [
          "Instead of taking a low-resolution screenshot of your phone's Flutter screen widget, Paktura uses a deterministic two-stage rendering pipeline:",
        ],
        bullets: [
          "Stage 1 — True Vector Typesetting: Paktura first builds a print-grade vector document using embedded Unicode NotoSans fonts (Regular and Bold) so the Philippine Peso sign (₱), decimals, company logo, and drawn signature are mathematically positioned.",
          "Stage 2 — 300 DPI Off-Thread Rasterization: When you tap 'Share Image (PNG)', Paktura rasterizes each page at 300 dots per inch (300 ÷ 72 × page dimensions) on a background isolate so your UI stays silky smooth at 60fps.",
          "Stage 3 — Automatic Vertical Multi-Page Stitching: If an order spans 2 or 3 pages, Paktura composites all pages onto a single continuous vertical canvas separated by a subtle 16px neutral divider (#E8ECF4) and exports a lossless PNG.",
        ],
        proTip:
          "Because Paktura's PNG output starts at 300 DPI with high-contrast vector typography, even after Facebook Messenger or Viber compresses the image during upload, every number and account digit remains crystal clear.",
      },
      {
        id: "anatomy-of-the-4-5-social-seller-card",
        heading:
          "3. Anatomy of the 4:5 Social Seller Card Template",
        paragraphs: [
          "While corporate accountants love standard A4 documents, A4 pages have a tall 1:1.414 aspect ratio designed for desktop monitors and laser printers. On a smartphone chat bubble, an A4 page looks narrow with tiny margins.",
          "That is why Paktura includes the 'Social Card' template on the Free Plan. Engineered at a 4:5 mobile portrait ratio (420pt × 525pt base canvas), it maximizes readability inside mobile chat apps:",
        ],
        bullets: [
          "Rounded Branded Header Banner: Displays your shop logo, business name, document type pill (INVOICE / OFFICIAL RECEIPT / QUOTATION), and sequential reference number.",
          "Clear Buyer & Delivery Metadata: Shows the customer's name, contact number, address, issue date, and payment status badge (PAID, PARTIAL, UNPAID, or OVERDUE).",
          "Bold Itemized Table: Lists each item, quantity, unit price, and line total in clean tabular numerals.",
          "High-Contrast Total & Balance Card: Highlights Total Amount, Amount Paid, and Balance Due so the customer never misses the final figure.",
          "Embedded Payment Instructions & Authorized Signature: Places your GCash/Maya/Bank account block and hand-drawn signature right at the bottom of the card.",
        ],
      },
      {
        id: "chat-workflow-from-order-to-paid-or",
        heading:
          "4. The Complete 60-Second Social Seller Workflow: From Chat Inquiry to Paid Resibo",
        paragraphs: [
          "Here is how top-performing Philippine online shops use Paktura to handle dozens of daily Messenger orders without losing a single payment:",
        ],
        bullets: [
          "Step 1 (Order Summary Invoice): When a buyer finalizes their items in chat, generate an Invoice (INV-2026-XXXX) and share the 300 DPI Social Card PNG in Messenger. The buyer sees the exact total and your GCash number on one branded card.",
          "Step 2 (Partial Reservation / Downpayment): For pre-orders or custom items requiring a 50% downpayment, tap 'Record Partial Payment' on the invoice. Paktura stamps the partial payment history and remaining balance on the updated PNG.",
          "Step 3 (Instant Official Receipt on Full Payment): Once the buyer sends their GCash transfer screenshot, tap 'Mark Paid', check 'Convert Invoice to Official Receipt', and send the updated 300 DPI Official Receipt (OR-2026-XXXX) with the green PAID stamp in two taps.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does generating a 300 DPI PNG require an internet connection?",
        answer:
          "No. Paktura's entire vector PDF builder and 300 DPI PNG rasterizer run 100% locally on your Android or iOS device. You can generate and save PNG receipts to your gallery completely offline.",
      },
      {
        question: "What happens if my receipt has 25+ items and spans two pages?",
        answer:
          "Paktura automatically stitches all pages vertically into a single continuous 300 DPI PNG image with a clean 16px page divider, so you only have to send one image file in Messenger or Viber instead of multiple separate attachments.",
      },
      {
        question: "Can I use my own shop brand color on the Social Card PNG?",
        answer:
          "Yes. Free users can switch live between 6 curated fintech color presets on the Preview screen, while Paktura Pro users can choose from 12 presets or enter any custom 6-digit #HEX brand color.",
      },
      {
        question: "Can I export both a 300 DPI PNG and an A4 PDF for the same invoice?",
        answer:
          "Yes. Every document in Paktura can be exported as a 300 DPI PNG image, a vector PDF file, or sent directly to a printer at any time without re-entering any data.",
      },
    ],
    relatedSlugs: [
      "best-offline-invoice-and-resibo-maker-app-philippines-2026",
      "ai-chat-to-invoice-turn-messenger-orders-into-receipts",
      "gcash-maya-bank-transfer-payment-instructions-on-invoices",
    ],
  },

  // ============================================================================
  // ARTICLE 3
  // ============================================================================
  {
    slug: "invoice-vs-official-receipt-vs-quotation-philippines-guide",
    title:
      "Invoice vs. Official Receipt (OR) vs. Quotation in the Philippines: When to Issue Each",
    excerpt:
      "A clear, practical guide for Filipino freelancers, contractors, and SME owners on the legal and operational differences between a Price Quotation, a Billing Invoice, and an Official Receipt (OR).",
    category: "Accounting & Billing 101",
    readTime: "11 min read",
    wordCount: 1590,
    publishedAt: "2026-11-22",
    updatedAt: "2026-11-28",
    targetKeywords: [
      "invoice vs official receipt philippines",
      "quotation vs invoice ph",
      "official receipt maker philippines",
      "how to issue invoice philippines",
      "service invoice vs receipt",
      "billing statement vs official receipt ph",
    ],
    keyTakeaways: [
      "A Price Quotation (QT-) is a non-binding commercial estimate issued before a client commits; it carries a 'Valid Until' date and does not count as an unpaid receivable.",
      "An Invoice (INV-) is a formal request for payment issued once goods are delivered or services are billed; it tracks due dates, partial payments, and pending receivables.",
      "An Official Receipt (OR-) is definitive proof of payment collected; in Paktura, paid receipts are locked for audit integrity and increment your Collected revenue KPI.",
      "Paktura connects all three stages with 1-tap conversions: Quotation → Invoice → Official Receipt, preserving every line item, tax rule, and client detail.",
    ],
    comparisonTable: {
      caption:
        "Quick Reference Matrix: Quotation vs. Invoice vs. Official Receipt (OR) in Philippine Business",
      headers: [
        "Document Attribute",
        "1. Price Quotation (QT-)",
        "2. Invoice (INV-)",
        "3. Official Receipt (OR-)",
      ],
      rows: [
        [
          "When to Issue",
          "Before work starts or during price negotiation",
          "When billing the client for payment due (or downpayment)",
          "Immediately after receiving cash, GCash, Maya, or bank payment",
        ],
        [
          "Primary Purpose",
          "Define scope, itemized pricing, terms & validity window",
          "Request payment, establish due date & track open balance",
          "Acknowledge and prove that payment was received",
        ],
        [
          "Key Date Field",
          "Issue Date + Valid Until (Expiration Date)",
          "Issue Date + Payment Due Date",
          "Issue Date + Paid At Timestamp",
        ],
        [
          "Recipient Label on PDF/PNG",
          "PREPARED FOR",
          "BILL TO",
          "RECEIVED FROM / BILL TO",
        ],
        [
          "Total Label on PDF/PNG",
          "QUOTED TOTAL",
          "TOTAL DUE / BALANCE DUE",
          "TOTAL PAID",
        ],
        [
          "Impact on Dashboard Receivables",
          "Tracked separately under 'Active Quotations' (never inflates debt)",
          "Adds remaining balance to 'Pending Receivables' & Due Alerts",
          "Adds collected amount to 'Collected This Month' revenue",
        ],
      ],
    },
    howToTitle:
      "How to Run a Complete Quote-to-Invoice-to-Official-Receipt Workflow in Paktura",
    howToSteps: [
      {
        name: "Create & Send a Price Quotation (QT-)",
        text: "Tap (+) → New Quotation. Select your prospect, add your proposed items or service packages, set a 14-day or 30-day 'Valid Until' date, and export using the Proposal Sheet template with a Client Conforme signature block.",
      },
      {
        name: "Convert Approved Quotation to Invoice in 1 Tap",
        text: "Once the client signs or replies 'Go ahead', open the Quotation preview in Paktura and tap 'To Invoice' on the bottom action bar. Paktura atomically assigns the next Invoice number (e.g., INV-2026-0014) and moves it into your active receivables.",
      },
      {
        name: "Record Downpayment or Full Payment",
        text: "If the client pays a 50% downpayment, tap the (⋮) menu → 'Record Partial Payment'. When the client pays the remaining balance, tap 'Mark Paid'.",
      },
      {
        name: "Convert Paid Invoice into an Official Receipt (OR-)",
        text: "Inside the 'Mark Paid' confirmation dialog, leave 'Convert Invoice to Official Receipt' checked. Paktura assigns the next sequential OR number (e.g., OR-2026-0009), stamps it PAID, locks the record against accidental edits, and lets you share the final Official Receipt immediately.",
      },
    ],
    sections: [
      {
        id: "why-mixing-up-billing-documents-causes-problems",
        heading:
          "1. Why Mixing Up Quotations, Invoices, and Receipts Hurts Your Cash Flow",
        paragraphs: [
          "One of the most frequent mistakes new freelancers, contractors, and small business owners make in the Philippines is using the words 'Quotation', 'Invoice', and 'Official Receipt' interchangeably. Sending an Official Receipt before the client has actually paid you creates serious legal and accounting exposure because a receipt serves as written acknowledgment that money has already changed hands.",
          "Conversely, sending an ordinary Invoice when a prospect only asked for a ballpark price estimate causes your dashboard's 'Unpaid Receivables' and 'Overdue Alerts' to fill up with ghosts—deals that were never closed in the first place.",
          "Understanding the exact role of each document—and using an app that enforces clean boundaries between them—keeps your bookkeeping accurate and shows corporate clients that you run a disciplined operation.",
        ],
      },
      {
        id: "stage-1-price-quotation",
        heading:
          "2. Stage 1: The Price Quotation (QT-) — Locking In Scope & Client Conforme",
        paragraphs: [
          "Whenever a prospective client asks 'Magkano po pa-cater for 80 pax?' or 'Can you send a proposal for our website redesign?', your first move should always be a Price Quotation.",
          "In Paktura, Quotations use the atomic prefix QT- (e.g., QT-2026-0001) and are purposefully isolated from your unpaid debt metrics:",
        ],
        bullets: [
          "Dedicated 'Active Quotations' Hero Card: Swipe to the third card on your Paktura Home carousel to see the total value and count of all open proposals.",
          " Standardized Quotation Terminology: Every PDF and PNG template automatically switches its headers to 'QUOTATION', labels the client block 'PREPARED FOR', displays 'Valid Until' instead of 'Due Date', and labels the grand total 'QUOTED TOTAL'.",
          "No False Payment Recording: Because a quotation is not yet an active bill, Paktura hides partial-payment recording buttons on quotations and instead gives you a prominent 1-tap 'To Invoice' conversion button.",
        ],
      },
      {
        id: "stage-2-billing-invoice",
        heading:
          "3. Stage 2: The Invoice (INV-) — Billing the Client & Tracking Receivables",
        paragraphs: [
          "An Invoice is issued the moment your client agrees to proceed and you need to collect payment—whether that is 100% upfront for an online retail order, a 50% mobilization downpayment for a project, or a Net-15 / Net-30 monthly retainer bill.",
          "When you tap 'To Invoice' on a Quotation (or create a New Invoice from scratch), Paktura performs an atomic SQLite transaction inside your encrypted vault:",
        ],
        bullets: [
          "Atomic Invoice Numbering: Increments your business profile's invoice counter inside a transaction lock so two invoices can never collide on the same number (e.g., INV-2026-0001, INV-2026-0002).",
          "Receivables & Due Date Tracking: Adds the unpaid balance to your 'Pending Receivables' counter and schedules local notifications 3 days before, 1 day before, and at 9:00 AM on the due date.",
          "Installment & Downpayment Ledger: Allows you to log multiple partial payments over time while printing the exact 'Amount Paid' and 'Balance Due' on the invoice.",
        ],
      },
      {
        id: "stage-3-official-receipt",
        heading:
          "4. Stage 3: The Official Receipt (OR-) — Proof of Payment & Audit Lock",
        paragraphs: [
          "Once funds arrive in your GCash, Maya, bank account, or cash drawer, the transaction is settled. In Paktura, you can either issue a standalone Official Receipt directly from the Home screen (perfect for walk-in cash sales) or convert an existing Invoice into an Official Receipt when marking it paid.",
          "To preserve financial integrity, Paktura enforces an automatic Audit Lock on paid receipts. Once an Official Receipt is marked PAID, a subtle lock badge appears next to the document number and editing is disabled so historical revenue figures cannot be tampered with accidentally. If you ever need to bill the same client for a repeat order, simply tap the (⋮) menu and choose 'Duplicate as New Draft'.",
        ],
        proTip:
          "With the modern Philippine Ease of Paying Taxes (EOPT) Act reforms, having clean, sequentially numbered Invoices and Official Receipts stored in an encrypted digital ledger makes reconciling your quarterly summary books effortless.",
      },
    ],
    faqs: [
      {
        question: "Can I customize the document number prefixes (INV-, OR-, QT-)?",
        answer:
          "Yes. Go to Settings → Business Profile in Paktura to customize your Invoice Prefix (default INV-) and Receipt Prefix (default OR-). Paktura automatically appends the current year and a zero-padded 4-digit sequence number (e.g., INV-2026-0001).",
      },
      {
        question: "Do Quotations trigger overdue payment notifications?",
        answer:
          "No. Paktura's notification engine strictly filters for open Invoices (unpaid or partially paid). Quotations never trigger overdue debt alerts.",
      },
      {
        question: "What happens if I convert an Invoice to an Official Receipt?",
        answer:
          "Paktura records the final settlement entry in the payment ledger, assigns the next sequential Official Receipt number (e.g., OR-2026-0005), changes the document type to Receipt, stamps the exact paid timestamp, and locks the document.",
      },
      {
        question: "Can I duplicate an old Official Receipt or Invoice for a repeat customer?",
        answer:
          "Yes. Open any locked Paid document, tap the top-right (⋮) menu, and tap 'Duplicate as New Draft'. Paktura copies all line items and client details into a fresh, editable draft with today's date.",
      },
    ],
    relatedSlugs: [
      "how-to-write-professional-price-quotations-with-client-conforme",
      "how-to-track-downpayments-partial-payments-and-overdue-invoices",
      "best-offline-invoice-and-resibo-maker-app-philippines-2026",
    ],
  },

  // ============================================================================
  // ARTICLE 4
  // ============================================================================
  {
    slug: "how-to-print-58mm-80mm-thermal-pos-receipts-from-phone",
    title:
      "How to Generate & Print 58mm and 80mm Thermal POS Receipts From Your Phone Offline",
    excerpt:
      "Complete setup guide for printing crisp 58mm and 80mm thermal POS receipts from your Android phone or iPhone using Paktura's dedicated monochrome thermal roll templates.",
    category: "POS & Retail Operations",
    readTime: "10 min read",
    wordCount: 1450,
    publishedAt: "2026-11-23",
    updatedAt: "2026-11-28",
    targetKeywords: [
      "58mm thermal receipt printer app",
      "80mm pos receipt generator",
      "mobile pos receipt maker philippines",
      "bluetooth thermal printer invoice app",
      "offline pos resibo",
      "thermal receipt template philippines",
    ],
    keyTakeaways: [
      "Standard A4 invoices become illegible when shrunk onto narrow 58mm or 80mm thermal rolls; dedicated paper-width geometry is essential.",
      "Paktura includes both Thermal 58mm (compact portable printers) and Thermal 80mm (countertop POS printers) templates for free.",
      "Monochrome high-contrast typography and dashed dividers eliminate muddy gray thermal shading.",
      "Print directly via Android/iOS OS Print Services or export a 300 DPI PNG strip to any Bluetooth thermal printer utility app.",
    ],
    comparisonTable: {
      caption:
        "Thermal Paper Roll Specifications: 58mm Portable Roll vs. 80mm Countertop POS Roll in Paktura",
      headers: [
        "Specification",
        "Thermal 58mm Template (Free)",
        "Thermal 80mm Template (Free)",
        "Standard A4 PDF Templates",
      ],
      rows: [
        [
          "Physical Paper Width",
          "57mm – 58mm roll (48mm printable width)",
          "79mm – 80mm roll (72mm printable width)",
          "210mm × 297mm sheet",
        ],
        [
          "Best Hardware Match",
          "Pocket Bluetooth printers, delivery vans, food carts, bazaar booths",
          "Countertop retail POS printers, cafés, hardware & wholesale counters",
          "Inkjet / Laser office printers & email attachments",
        ],
        [
          "Typography & Contrast",
          "8pt–12pt pure black (#111111) with dashed dividers",
          "9pt–14pt pure black (#111111) with wider item columns",
          "Full-color brand headers & multi-column tables",
        ],
        [
          "Page Length Behavior",
          "Continuous roll height calculated dynamically from item count",
          "Continuous roll height calculated dynamically from item count",
          "Paginated multi-page A4 sheets",
        ],
      ],
    },
    howToTitle:
      "How to Print a 58mm or 80mm Thermal Receipt From Paktura",
    howToSteps: [
      {
        name: "Pair Your Bluetooth or USB Thermal Printer",
        text: "Turn on your 58mm or 80mm thermal printer and pair it in your phone's Bluetooth settings (commonly named MTP-II, RPP02N, Goojprt, Xprinter, or Epson TM).",
      },
      {
        name: "Create Your Official Receipt or Invoice in Paktura",
        text: "Select your items from the Catalog, enter the buyer's name (or walk-in customer), and tap Preview & Export.",
      },
      {
        name: "Swipe to 'Thermal 58mm' or 'Thermal 80mm'",
        text: "On the bottom template carousel of the Preview screen, select either 'Thermal 58mm' or 'Thermal 80mm' to match your physical paper roll width.",
      },
      {
        name: "Tap Print or Share 300 DPI PNG to Your Thermal App",
        text: "Tap the printer icon in the top-right corner of the Preview screen for direct OS print-service printing, or tap 'Share Image (PNG)' and select your printer's companion app (such as RawBT, Thermer, or ePOS) for instant Bluetooth roll printing.",
      },
    ],
    sections: [
      {
        id: "why-a4-documents-fail-on-thermal-printers",
        heading:
          "1. Why Standard A4 PDF Invoices Print Illegibly on 58mm & 80mm Thermal Printers",
        paragraphs: [
          "Affordable portable Bluetooth thermal printers (which cost only ₱700 to ₱1,800 on Shopee and Lazada) have revolutionized Philippine micro-retail, weekend bazaar booths, food kiosks, and field delivery services. They require zero ink cartridges, run on rechargeable batteries for days, and print a physical resibo in two seconds.",
          "However, most mobile invoice apps only generate wide A4 or US Letter pages. When you send a 210mm-wide A4 page to a 58mm thermal printer, the printer driver has to scale the entire page down by 73%. A 10pt font shrinks to a microscopic 2.7pt font, and colored header banners turn into muddy, unreadable dithered gray blocks on heat-sensitive thermal paper.",
        ],
      },
      {
        id: "how-paktura-engineers-native-58mm-80mm-layouts",
        heading:
          "2. How Paktura Engineers Dedicated 58mm and 80mm Continuous Roll Layouts",
        paragraphs: [
          "Instead of shrinking an A4 page, Paktura's PDF and PNG rendering engine builds native continuous-roll geometry specifically for 58mm (164pt canvas width) and 80mm (226pt canvas width) thermal paper:",
        ],
        bullets: [
          "Dynamic Continuous Roll Height: Paktura calculates the exact vertical height needed based on your business header, line item count, discount/tax breakdown, payment history, and signature so the thermal printer cuts the roll cleanly with zero wasted paper.",
          "Pure Monochrome High-Contrast Ink: Thermal printheads perform best with 100% solid black text and crisp dashed rules. Paktura automatically strips out background color gradients when in Thermal mode so every character prints dark and legible.",
          "2-Line Wrapped Item Format: Each product prints its full name in bold on the first line, followed by 'Qty × Unit Price' on the left and the exact 'Line Total' right-aligned on the second line—preventing long product names from clipping.",
          "Complete Tax, Payment & Balance Breakdown: Displays Subtotal, Discount, Tax, Shipping, Total, Paid amount, Balance Due, and your authorized signature at the bottom of the slip.",
        ],
        codeExample: {
          label: "Sample 58mm Thermal Roll Layout Output",
          content: `       [ BUSINESS LOGO ]
     MINGGIT COFFEE & ROASTERY
   BGC, Taguig City · 0917-XXX-XXXX
         TIN: 123-456-789-000
--------------------------------
OFFICIAL RECEIPT
No: OR-2026-0001
Date: 28 Nov 2026
Client: Walk-In Customer
Status: PAID
--------------------------------
Spanish Latte (Iced 16oz)
3 x ₱140.00              ₱420.00
Butter Croissant
2 x ₱95.00               ₱190.00
--------------------------------
Subtotal                 ₱610.00
Tax (12% Incl.)           ₱65.36
--------------------------------
TOTAL                    ₱610.00
Paid                     ₱610.00
Balance                    ₱0.00
--------------------------------
Pay via GCash: 0917-XXX-XXXX
     Thank you for your business!`,
        },
      },
      {
        id: "best-thermal-printers-philippines",
        heading:
          "3. Recommended 58mm & 80mm Thermal Printer Workflows for Philippine Shops",
        paragraphs: [
          "Whether you use a pocket 58mm Bluetooth printer for cash-on-delivery (COD) riders or an 80mm desktop auto-cutter printer at your shop counter, Paktura gives you two reliable offline printing paths:",
        ],
        bullets: [
          "Method A — Direct System Print Dialog: Tap the top-right Print icon on Paktura's Document Preview screen to send the exact roll-dimension vector PDF directly to any Wi-Fi, USB OTG, or Mopria/AirPrint-enabled POS printer.",
          "Method B — 300 DPI PNG Share to ESC/POS Companion Apps: For budget Bluetooth thermal printers that use companion drivers like RawBT, Thermer, or Loyverse print utilities, tap 'Share Image (PNG)' while on the Thermal 58mm or 80mm template and select your print utility. Because Paktura exports at 300 DPI monochrome contrast, the thermal head prints instantaneously without scaling distortion.",
        ],
        proTip:
          "Both the Thermal 58mm and Thermal 80mm templates are 100% free inside Paktura—no Pro subscription required.",
      },
    ],
    faqs: [
      {
        question: "Are the 58mm and 80mm thermal templates free in Paktura?",
        answer:
          "Yes. Both Thermal 58mm and Thermal 80mm templates are included in Paktura's Free Plan with unlimited Official Receipts and Quotations.",
      },
      {
        question: "Can I print my business logo and signature on a thermal receipt?",
        answer:
          "Yes. Paktura automatically centers your uploaded business logo at the top of the thermal roll and places your drawn signature and TIN/Tax ID cleanly on the slip.",
      },
      {
        question: "Which size should I choose: 58mm or 80mm?",
        answer:
          "Choose Thermal 58mm if you use a compact, battery-powered portable Bluetooth printer (standard roll width is 57mm/58mm). Choose Thermal 80mm if you have a wider countertop retail POS printer with an auto-cutter.",
      },
      {
        question: "Can I also send the thermal receipt image on Messenger?",
        answer:
          "Absolutely. Many Filipino sellers love sending the Thermal 58mm or 80mm 300 DPI PNG image directly in Messenger because customers immediately recognize the classic supermarket receipt look.",
      },
    ],
    relatedSlugs: [
      "best-offline-invoice-and-resibo-maker-app-philippines-2026",
      "how-to-send-300-dpi-png-receipts-messenger-viber-whatsapp",
      "gcash-maya-bank-transfer-payment-instructions-on-invoices",
    ],
  },

  // ============================================================================
  // ARTICLE 5
  // ============================================================================
  {
    slug: "gcash-maya-bank-transfer-payment-instructions-on-invoices",
    title:
      "How to Add GCash, Maya & Bank Transfer Details to Invoices to Get Paid 2× Faster",
    excerpt:
      "Stop re-typing your 11-digit GCash number or BPI/BDO account in every chat. Learn how Paktura's reusable Payment Blocks reduce payment friction and accelerate collections.",
    category: "Cash Flow & Collections",
    readTime: "9 min read",
    wordCount: 1390,
    publishedAt: "2026-11-24",
    updatedAt: "2026-11-28",
    targetKeywords: [
      "gcash invoice template",
      "maya payment receipt app",
      "how to add payment details on invoice",
      "bpi bdo invoice payment instructions",
      "get paid faster philippines",
      "instapay payment instructions invoice",
    ],
    keyTakeaways: [
      "Payment friction is the #1 cause of delayed invoice settlements for Filipino freelancers and online sellers.",
      "Typing account numbers manually in chat invites costly single-digit typos and gets lost when invoices are forwarded to finance teams.",
      "Paktura's Catalog → Payment Blocks lets you store unlimited GCash, Maya, BPI, BDO, UnionBank, and Wise profiles offline.",
      "Set a Default Payment Block for zero-tap auto-fill, or insert client-specific accounts inside the Document Editor in one tap.",
    ],
    comparisonTable: {
      caption:
        "Philippine Payment Channels You Can Store in Paktura's Reusable Payment Blocks",
      headers: [
        "Payment Channel Type",
        "Supported Providers",
        "Recommended Fields to Include in Your Paktura Payment Block",
      ],
      rows: [
        [
          "Philippine E-Wallets",
          "GCash, Maya (PayMaya), GrabPay, ShopeePay",
          "Wallet Provider · Masked/Full Account Name (e.g., JU*N D.) · 11-Digit Mobile Number",
        ],
        [
          "Local InstaPay / PESONet Banks",
          "BPI, BDO, UnionBank, Metrobank, Landbank, Security Bank, RCBC, Chinabank",
          "Bank Name · Account Holder Name · Account Number · Account Type (Savings/Checking) · InstaPay/PESONet note",
        ],
        [
          "International Freelance Rails",
          "Wise (USD/EUR/GBP/AUD), Payoneer, PayPal, Swift / IBAN",
          "Currency · Receiving Bank · Routing/Sort Code or IBAN · Account Number · Reference Invoice No.",
        ],
      ],
    },
    howToTitle:
      "How to Create & Auto-Insert Reusable GCash, Maya & Bank Payment Blocks",
    howToSteps: [
      {
        name: "Open Catalog → Payment Blocks",
        text: "Tap the 'Catalog' tab on Paktura's bottom navigation bar and select the 'Payment Blocks' segment at the top.",
      },
      {
        name: "Tap (+) to Add Your Payment Account",
        text: "Enter a clear Label (e.g., 'GCash Primary', 'BPI Corporate Savings', or 'Wise USD Account'), Account Name, Account Number, and optional instructions (e.g., 'Please send screenshot of InstaPay receipt with Invoice No.').",
      },
      {
        name: "Mark Your Primary Account as Default",
        text: "Toggle 'Use as default payment block'. Paktura will now automatically pre-populate these payment details on every new Invoice, Receipt, and Quotation.",
      },
      {
        name: "Switch Payment Blocks Per Client in 1 Tap",
        text: "When billing a foreign client in USD or a corporate client who prefers bank transfer over GCash, tap 'Insert Saved' next to Payment Instructions in the Document Editor and pick your alternate Payment Block.",
      },
    ],
    sections: [
      {
        id: "hidden-cost-of-payment-friction",
        heading:
          "1. The Hidden Cost of 'Ano Po GCash Number Niyo?' in Daily Business",
        paragraphs: [
          "Think about how many times a week a customer is ready to pay you, opens your invoice, and then stops because they cannot find your GCash number or bank account details on the document. They message you on Messenger or email asking for your account number. If you are in a meeting, driving, or asleep, three hours pass before you reply. By the time you send your digits, the buyer is busy with something else—and a 5-minute payment turns into a 4-day follow-up chase.",
          "Even worse, when you type an 11-digit mobile wallet number or a 10-to-12-digit bank account number manually in chat, a single transposed digit can send your customer's InstaPay transfer to the wrong recipient.",
          "Embedding verified, pre-formatted payment instructions directly inside the PDF and 300 DPI PNG document itself ensures that whoever opens the invoice—whether it is the buyer on Messenger or an accounts payable clerk in Makati—has everything needed to settle the bill immediately.",
        ],
      },
      {
        id: "best-practices-for-ph-payment-instructions",
        heading:
          "2. Best Practices for Formatting GCash, Maya & InstaPay Instructions on Invoices",
        paragraphs: [
          "To get paid faster and simplify reconciliation, structure your Paktura Payment Block using these three field-tested tips:",
        ],
        bullets: [
          "Include Both E-Wallet and Bank Options: Many Filipino buyers keep spending money in GCash or Maya, while higher-ticket B2B orders (₱15,000+) are usually sent via BPI, BDO, or UnionBank InstaPay/PESONet. Offering both removes any excuse for delay.",
          "Show Both Full Name and Masked GCash Initials: Since GCash masks recipient names during confirmation (e.g., JU*N D.), writing 'Account Name: Juan Dela Cruz (GCash shows JU*N D.)' gives first-time buyers instant peace of mind that they entered the right number.",
          "Ask for the Invoice Number in the Transfer Remarks: Add a short note like 'Please include Invoice # in InstaPay remarks' so you can match incoming deposits in seconds.",
        ],
        codeExample: {
          label: "Recommended High-Conversion Payment Block Template",
          content: `GCash / Maya: 0917-123-4567
Account Name: Juan Dela Cruz (GCash displays JU*N D.)

BPI Savings (InstaPay / PESONet):
Account Name: Juan Dela Cruz Studio
Account No: 1234-5678-90

Note: Please include your Invoice No. (e.g. INV-2026-0012) in the transfer reference.`,
        },
      },
      {
        id: "matching-payment-blocks-to-currencies",
        heading:
          "3. Pairing Payment Blocks With Multi-Currency Invoices (PHP vs. USD/EUR/AUD)",
        paragraphs: [
          "If you are a Filipino freelancer or agency billing local clients in Philippine Peso (₱ PHP) and international clients in US Dollars ($ USD) or Australian Dollars (A$ AUD), Paktura's reusable Payment Blocks save you from accidentally sending a local GCash number to a client in New York.",
          "Simply save one default Payment Block for your PHP accounts (GCash / BPI / UnionBank) and a second Payment Block for your Wise USD/EUR/AUD receiving accounts. When you create an invoice for an international client and switch the document currency to USD, tap 'Insert Saved' in the Payment Instructions card and select your Wise USD block in one tap.",
        ],
        proTip:
          "All saved Payment Blocks are stored in your local SQLCipher AES-256 encrypted database and included automatically in both your offline .bak exports and Cloud Sync backups.",
      },
    ],
    faqs: [
      {
        question: "How many Payment Blocks can I save in Paktura?",
        answer:
          "You can save multiple Payment Blocks in your Catalog (for example: GCash, Maya, BPI, BDO, UnionBank, and Wise) on both the Free Plan and Paktura Pro.",
      },
      {
        question: "Can I combine two accounts (e.g., GCash + BPI) inside one Payment Block?",
        answer:
          "Yes. You can list both your e-wallet and bank transfer instructions inside a single default Payment Block so every client sees both payment options on your invoice.",
      },
      {
        question: "Do Payment Instructions appear on all 9 PDF and PNG templates?",
        answer:
          "Yes. Every template in Paktura—from Modern Minimal and Social Seller Card to Thermal 58mm/80mm and the 4 Pro executive layouts—renders your Payment Instructions block clearly.",
      },
      {
        question: "Can I edit the Payment Instructions on a single invoice without changing my saved default?",
        answer:
          "Yes. Inside the Document Editor, the Payment Instructions text field is completely editable per document without overwriting your saved Catalog presets.",
      },
    ],
    relatedSlugs: [
      "how-to-send-300-dpi-png-receipts-messenger-viber-whatsapp",
      "multi-currency-invoicing-for-filipino-freelancers-and-vas",
      "how-to-track-downpayments-partial-payments-and-overdue-invoices",
    ],
  },

  // ============================================================================
  // ARTICLE 6
  // ============================================================================
  {
    slug: "multi-currency-invoicing-for-filipino-freelancers-and-vas",
    title:
      "Multi-Currency Invoicing for Filipino Freelancers & VAs: Billing in PHP, USD, AUD, GBP & EUR",
    excerpt:
      "How Filipino remote workers, Virtual Assistants, developers, and creative agencies bill foreign clients in 17 currencies while tracking unified Philippine Peso revenue with exact Decimal math.",
    category: "Freelancers & Remote Work",
    readTime: "12 min read",
    wordCount: 1620,
    publishedAt: "2026-11-25",
    updatedAt: "2026-11-28",
    targetKeywords: [
      "multi currency invoice app philippines",
      "usd to php invoice generator",
      "freelancer billing app philippines",
      "virtual assistant invoice template ph",
      "currency converter invoice app",
      "remote worker invoice maker ph",
    ],
    keyTakeaways: [
      "Supports 17 global currencies across 0-decimal (JPY, KRW, VND), 2-decimal (PHP, USD, EUR, GBP, AUD, SGD, CAD, AED, MYR, THB, IDR, INR), and 3-decimal (KWD, BHD) minor-unit rules.",
      "Live exchange rates refresh automatically when online and cache inside hardware secure storage so multi-currency conversion works 100% offline.",
      "The 1-Tap Currency Switcher converts Dashboard KPIs, 6-month revenue charts, client order histories, and catalog prices without corrupting stored document values.",
      "Embedded Unicode NotoSans fonts ensure every currency symbol (₱, $, €, £, ¥, ₹, ₫, ₩, ฿) renders cleanly in PDF and 300 DPI PNG exports.",
    ],
    comparisonTable: {
      caption:
        "All 17 Currencies Supported Natively in Paktura's Multi-Currency Engine",
      headers: [
        "Region / Market",
        "Currency Codes & Symbols",
        "Minor Units (Decimal Precision)",
        "Typical Philippine Use Case",
      ],
      rows: [
        [
          "Philippines (Default)",
          "PHP (₱)",
          "2 decimals (Centavos · 100)",
          "Local business billing, SME sales, domestic retainers",
        ],
        [
          "North America & Europe",
          "USD ($), CAD (CA$), EUR (€), GBP (£)",
          "2 decimals (Cents / Pence · 100)",
          "Upwork/direct US & UK clients, SaaS retainers, VA agencies",
        ],
        [
          "Asia-Pacific Hub",
          "AUD (A$), SGD (S$), MYR (RM), THB (฿), IDR (Rp), INR (₹)",
          "2 decimals (100)",
          "Australian & Singaporean remote teams, ASEAN cross-border trade",
        ],
        [
          "Zero-Decimal Asian Currencies",
          "JPY (¥), KRW (₩), VND (₫)",
          "0 decimals (Whole integers · 1)",
          "Japanese, Korean & Vietnamese B2B consulting and exports",
        ],
        [
          "Middle East / GCC",
          "AED (AED), KWD (KD), BHD (BD)",
          "2 decimals (AED) · 3 decimals (KWD, BHD · 1000 Fils)",
          "Dubai, Kuwait & Bahrain architecture, engineering & remote agencies",
        ],
      ],
    },
    howToTitle:
      "How to Bill an International Client in USD/AUD While Tracking Revenue in PHP",
    howToSteps: [
      {
        name: "Keep Your Default Business Profile in PHP (₱) or Switch Anytime",
        text: "On the Paktura Home screen, your default currency badge sits right under your business name (e.g., 'PHP ₱'). Tap it anytime to switch your entire dashboard and catalog currency in one tap.",
      },
      {
        name: "Create an Invoice and Pick the Client's Currency (e.g., USD $)",
        text: "Inside the Document Editor, tap the Currency dropdown and choose USD ($), AUD (A$), GBP (£), EUR (€), or any of the 17 supported currencies.",
      },
      {
        name: "Automatic Line-Item & Catalog Price Conversion",
        text: "When you add a catalog item or switch a draft invoice's currency from PHP to USD, Paktura automatically converts existing unit prices, shipping, and fixed discounts using the active exchange rate and target minor-unit precision.",
      },
      {
        name: "View Unified Dashboard KPIs in Your Preferred Currency",
        text: "Back on the Home screen and 6-month Analytics sheet, Paktura converts every paid USD, EUR, or SGD invoice into your active display currency (e.g., PHP ₱) so your monthly totals are 100% accurate.",
      },
    ],
    sections: [
      {
        id: "why-single-currency-apps-break-freelancer-bookkeeping",
        heading:
          "1. Why Single-Currency Billing Apps Break Bookkeeping for Filipino Freelancers",
        paragraphs: [
          "The Philippines is one of the world's largest hubs for remote talent—from Virtual Assistants, Executive Assistants, and customer support leads to full-stack software engineers, UI/UX designers, and video editors. A typical Filipino freelancer or boutique agency might bill two clients in US Dollars ($1,500 USD), one client in Australian Dollars (A$2,200 AUD), and a local Manila brand in Philippine Peso (₱45,000 PHP).",
          "In naive billing apps, switching a document's currency symbol merely swaps the '$' character for '₱' without converting the underlying numbers—or worse, the dashboard adds $1,500 + ₱45,000 together as '46,500', rendering your monthly revenue chart completely meaningless.",
        ],
      },
      {
        id: "how-paktura-live-fx-and-offline-cache-works",
        heading:
          "2. How Paktura's Live Exchange Rate Sync & Offline Hardware Cache Work",
        paragraphs: [
          "Paktura solves multi-currency billing with a three-tier exchange rate architecture (`CurrencyExchangeService`):",
        ],
        bullets: [
          "Tier 1 — Live Exchange Rate Refresh: When your phone has internet access, Paktura fetches current USD-base exchange rates across all 17 supported currencies.",
          "Tier 2 — Hardware-Backed Offline Cache: Every fetched rate snapshot is persisted locally inside your device's encrypted secure storage (`FlutterSecureStorage`) with a timestamp so exact conversions continue working when you are offline or traveling.",
          "Tier 3 — Bundled Fallback Snapshot: Even on a brand-new offline installation that has never connected to the internet, Paktura ships with a verified baseline FX table so currency conversion never crashes or returns zero.",
        ],
        proTip:
          "When converting between currencies with different minor-unit scales—such as PHP (2 decimals, 100 centavos) to Japanese Yen (0 decimals) or Kuwaiti Dinar (3 decimals, 1000 fils)—Paktura uses exact Rational cross-multiplication before rounding half-up to the target minor unit.",
      },
      {
        id: "unicode-glyph-safety-in-pdf-and-png",
        heading:
          "3. Zero Missing-Glyph Boxes: Full Unicode Currency Rendering in PDF & 300 DPI PNG",
        paragraphs: [
          "Many Flutter and web PDF generators rely on standard Helvetica Type-1 fonts that lack glyphs for the Philippine Peso sign (₱), Indian Rupee (₹), Vietnamese Dong (₫), Korean Won (₩), or Thai Baht (฿)—printing ugly empty squares (`□`) on your client's invoice.",
          "Paktura embeds full Google NotoSans Regular and Bold TrueType fonts directly inside its offline asset bundle. Every single currency symbol, accented character, and tabular digit renders with crisp typographic fidelity across all 9 PDF and 300 DPI PNG templates.",
        ],
      },
    ],
    faqs: [
      {
        question: "If I change my dashboard currency from PHP to USD, does it alter my old locked receipts?",
        answer:
          "No. Locked paid receipts keep their original billed currency and exact integer minor-unit amounts forever. Switching your dashboard display currency dynamically converts your KPI summaries, analytics charts, payment alert totals, and client lifetime totals for viewing.",
      },
      {
        question: "What happens when I change the currency inside the Document Editor?",
        answer:
          "Inside the Document Editor, switching a draft document's currency (for example, from PHP to USD) automatically converts the unit prices of existing line items, shipping fee, and fixed discount amount using the live/cached FX rate so you don't have to recalculate them manually.",
      },
      {
        question: "Are all 17 currencies available on the Free Plan?",
        answer:
          "Yes. All 17 currencies and the 1-Tap Currency Switcher are available to both Free Plan and Paktura Pro users.",
      },
      {
        question: "How does Paktura handle zero-decimal currencies like JPY or 3-decimal currencies like KWD?",
        answer:
          "Paktura inspects each currency's `minorUnits` specification (0 for JPY/KRW/VND, 2 for PHP/USD/EUR, 3 for KWD/BHD) and formats both the input fields and PDF/PNG output with the exact required decimal places.",
      },
    ],
    relatedSlugs: [
      "gcash-maya-bank-transfer-payment-instructions-on-invoices",
      "how-to-write-professional-price-quotations-with-client-conforme",
      "best-offline-invoice-and-resibo-maker-app-philippines-2026",
    ],
  },

  // ============================================================================
  // ARTICLE 7
  // ============================================================================
  {
    slug: "how-to-track-downpayments-partial-payments-and-overdue-invoices",
    title:
      "How to Track Downpayments, Partial Payments (Hulugan) & Automatic Due Date Alerts",
    excerpt:
      "Master project downpayments, staggered hulugan installments, and reboot-persistent payment due notifications without messy Excel spreadsheets.",
    category: "Receivables & Cash Flow",
    readTime: "10 min read",
    wordCount: 1510,
    publishedAt: "2026-11-25",
    updatedAt: "2026-11-28",
    targetKeywords: [
      "partial payment invoice app",
      "downpayment receipt maker philippines",
      "hulugan tracker app",
      "overdue invoice reminder app",
      "payment due notification app",
      "accounts receivable tracker philippines",
    ],
    keyTakeaways: [
      "Record 30% or 50% mobilization downpayments and multiple staggered installments on a single invoice.",
      "Paktura automatically transitions document status from UNPAID → PARTIAL → PAID and prints every installment row on the PDF and 300 DPI PNG.",
      "Reboot-persistent local notifications alert you 3 days before, 1 day before, and at 9:00 AM on the due date—even after restarting your phone.",
      "Lock-screen notifications are strictly privacy-safe, showing aggregate counts without exposing client names or peso amounts.",
    ],
    comparisonTable: {
      caption:
        "How Paktura Automates the Complete Lifecycle of a Staggered Downpayment Invoice",
      headers: [
        "Milestone",
        "Client Action",
        "What You Tap in Paktura",
        "Automatic Invoice & Dashboard Update",
      ],
      rows: [
        [
          "1. Contract Signed (₱50,000 Total)",
          "Approves Quotation",
          "Tap 'To Invoice' on Quotation preview",
          "Creates INV-2026-0020 · Status: UNPAID · Balance Due: ₱50,000.00",
        ],
        [
          "2. 50% Downpayment (₱25,000)",
          "Sends ₱25,000 via GCash / BPI",
          "Menu (⋮) → 'Record Partial Payment' → ₱25,000",
          "Status: PARTIAL · Paid: ₱25,000 · Balance Due: ₱25,000 · Logs payment row",
        ],
        [
          "3. Progress Milestone (₱15,000)",
          "Sends second tranche ₱15,000",
          "Menu (⋮) → 'Record Partial Payment' → ₱15,000",
          "Status: PARTIAL · Paid: ₱40,000 · Balance Due: ₱10,000 · Appends 2nd row",
        ],
        [
          "4. Final Settlement (₱10,000)",
          "Pays remaining ₱10,000 balance",
          "Tap 'Mark Paid' → Convert to Official Receipt",
          "Creates OR-2026-0015 · Status: PAID · Balance: ₱0.00 · Audit Locked",
        ],
      ],
    },
    howToTitle:
      "How to Record a Partial Downpayment and Enable Automatic Due Date Alerts",
    howToSteps: [
      {
        name: "Open Any Unpaid Invoice on the Preview Screen",
        text: "Tap the open invoice from your Home screen's Recent Documents list (or filter by the 'Unpaid' pill).",
      },
      {
        name: "Tap the Top-Right Menu (⋮) → 'Record Partial Payment'",
        text: "Enter the downpayment or installment amount collected, select the payment method (e.g., GCash, Maya, Bank Transfer, Cash), and add an optional reference number or note.",
      },
      {
        name: "Share the Updated Partial-Payment Invoice",
        text: "Paktura immediately updates the status badge to PARTIAL, deducts the payment from Balance Due, and prints a 'Payment History' table on the PDF and 300 DPI PNG so your client has an updated statement.",
      },
      {
        name: "Turn On Reboot-Persistent Payment Due Alerts",
        text: "Tap the notification bell icon at the top of the Home screen (or go to Settings → Payment Reminders) and toggle 'Payment Due & Upcoming Alerts' ON.",
      },
    ],
    sections: [
      {
        id: "why-downpayments-and-hulugan-break-simple-receipt-apps",
        heading:
          "1. Why 50% Downpayments & Hulugan Installments Break Simple Receipt Apps",
        paragraphs: [
          "Across Philippine service and retail industries—from wedding photographers, catering teams, and custom furniture makers to dental clinics, architectural contractors, and gadget installment (hulugan) sellers—customers rarely pay 100% in a single lump sum. The universal standard is a 30% to 50% downpayment upon booking, followed by progress payments or weekly/monthly tranches.",
          "Most basic invoice generators only understand two states: Unpaid or Paid. That forces business owners to invent clumsy workarounds, like creating three separate invoices for one project or manually editing line items to subtract prior payments—which destroys your historical audit trail.",
        ],
      },
      {
        id: "inside-paktura-append-only-payment-ledger",
        heading:
          "2. Inside Paktura's Append-Only Partial Payment Ledger",
        paragraphs: [
          "Paktura models payments the way real accounting systems do: every document has an attached `payment_records` ledger table inside your encrypted SQLCipher database. Each time you record a partial payment:",
        ],
        bullets: [
          "Exact Balance Computation: Paktura sums all recorded payments in integer centavos, updates `paidAmountMinor`, and computes `Balance Due = Total − Paid` with zero rounding drift.",
          "Printed Installment History on PDF & PNG: All 9 templates automatically render each partial payment's date, method (e.g., GCash / BPI), note, and amount right above the remaining Balance Due.",
          "Real-Time Dashboard KPI Sync: Your Home screen immediately adds the collected downpayment to 'Collected This Month' while keeping only the remaining unpaid portion inside 'Pending Receivables'.",
        ],
      },
      {
        id: "reboot-persistent-privacy-safe-due-alerts",
        heading:
          "3. Reboot-Persistent, Privacy-Safe Payment Due & Overdue Notifications",
        paragraphs: [
          "Forgetting to follow up on a due invoice is the fastest way to hurt your business cash flow. Paktura includes a native local notification engine (`PaymentNotificationService`) backed by a dedicated Android Boot Receiver (`PaymentReminderBootReceiver` listening for `BOOT_COMPLETED` and `MY_PACKAGE_REPLACED`).",
          "Even if your phone battery dies or you restart your device, Paktura automatically reschedules your upcoming invoice reminders in the background without requiring you to open the app first:",
        ],
        bullets: [
          "3 Days Before Due Date (9:00 AM Local Time): Early heads-up so you can prepare your client.",
          "1 Day Before Due Date (9:00 AM Local Time): Reminder to send a friendly check-in.",
          "On the Exact Due Date (9:00 AM Local Time): Morning alert for all invoices due today.",
          "Strict Lock-Screen Privacy: Notifications never display client names, invoice numbers, or peso figures on your lock screen (e.g., '2 invoices are due today. Open Paktura to review and send payment follow-ups.').",
        ],
        proTip:
          "Tap the notification bell on your Home screen anytime to open the Payment Due & Overdue sheet, where open bills are grouped into Overdue, Due Today, and Upcoming (Next 3 Days) with live multi-currency totals.",
      },
    ],
    faqs: [
      {
        question: "Can I record multiple partial payments (e.g., 4 weekly installments) on one invoice?",
        answer:
          "Yes. You can log as many partial payments as needed on a single invoice until the remaining balance reaches zero, at which point Paktura automatically marks the document PAID.",
      },
      {
        question: "Do payment notifications work offline without internet?",
        answer:
          "Yes. Paktura schedules local notifications directly with your device's operating system timezone alarm manager, so alerts fire reliably at 9:00 AM even when you have zero Wi-Fi or mobile data.",
      },
      {
        question: "What happens if I tap the Eye icon to hide amounts on the Dashboard?",
        answer:
          "When the Eye privacy toggle is active, Paktura also masks the monetary amounts inside the Payment Due & Overdue Alerts sheet (`••••••`) so nobody looking over your shoulder can see your receivable figures.",
      },
      {
        question: "Can I use AI to write a polite follow-up message for an overdue balance?",
        answer:
          "Yes. On Paktura Pro, tap any overdue invoice from the Payment Alerts sheet and tap the AI Sparkles button next to 'Mark Paid' to generate a polite Friendly, Professional, or Firm reminder in English, Taglish, or Filipino.",
      },
    ],
    relatedSlugs: [
      "invoice-vs-official-receipt-vs-quotation-philippines-guide",
      "ai-chat-to-invoice-turn-messenger-orders-into-receipts",
      "gcash-maya-bank-transfer-payment-instructions-on-invoices",
    ],
  },

  // ============================================================================
  // ARTICLE 8
  // ============================================================================
  {
    slug: "ai-chat-to-invoice-turn-messenger-orders-into-receipts",
    title:
      "AI Chat-to-Invoice: How to Turn Messy Customer Chat Orders Into Itemized Invoices in 1 Tap",
    excerpt:
      "How Paktura Pro combines AI natural-language extraction (for Taglish, Filipino & English chat messages) with deterministic local Decimal math so AI never hallucinates your invoice totals.",
    category: "AI Automation (Paktura Pro)",
    readTime: "10 min read",
    wordCount: 1490,
    publishedAt: "2026-11-26",
    updatedAt: "2026-11-28",
    targetKeywords: [
      "ai invoice generator philippines",
      "chat to invoice app",
      "paste order to receipt app",
      "taglish payment reminder generator",
      "paktura pro ai",
      "messenger order to invoice automation",
    ],
    keyTakeaways: [
      "Copy any messy customer order from Messenger, Viber, WhatsApp, or SMS and paste it into 'AI Paste Order' to auto-populate client details, items, quantities, prices, and shipping.",
      "Understands natural Taglish, Filipino, and English shorthand ('3x Spanish Latte 140 each, bawas 50 discount, Lalamove 85').",
      "Strict Hybrid Safety Boundary: AI extracts structured text and unit numbers only—Paktura's local Decimal calculator computes every subtotal, discount, tax, and grand total.",
      "Includes an AI Payment Follow-Up Writer that drafts polite Taglish, Filipino, or English collection messages tailored to days overdue.",
    ],
    comparisonTable: {
      caption:
        "Hybrid AI Architecture: What Paktura AI Extracts vs. What Local Deterministic Decimal Math Computes",
      headers: [
        "Invoice Component",
        "Handled By",
        "Why This Hybrid Boundary Matters",
      ],
      rows: [
        [
          "Buyer Name, Phone, Email & Delivery Address",
          "Paktura Pro AI (`parse_order`)",
          "Extracts unstructured contact info from conversational Taglish chat messages",
        ],
        [
          "Line Item Names, Quantities & Unit Prices",
          "Paktura Pro AI (`parse_order`)",
          "Splits multi-item chat paragraphs into individual structured rows",
        ],
        [
          "Line Totals, Subtotal, Discount & 12% VAT",
          "Local Flutter `FinancialCalculator` (Exact Decimal)",
          "Guarantees 100% mathematical accuracy — AI is never allowed to guess totals",
        ],
        [
          "Overdue Payment Follow-Up Copy",
          "Paktura Pro AI (`payment_followup`)",
          "Drafts culturally natural Taglish/English reminders ready to copy to Messenger",
        ],
      ],
    },
    howToTitle:
      "How to Convert a Raw Facebook Messenger Order Into an Invoice With AI",
    howToSteps: [
      {
        name: "Copy the Customer's Order Message From Messenger or Viber",
        text: "Long-press the buyer's chat message containing their items, quantities, delivery address, and contact number, and tap Copy.",
      },
      {
        name: "Tap (+) → 'AI Paste Order → Auto-Fill Invoice'",
        text: "On Paktura's bottom navigation bar, tap the center (+) action button and select the Paktura Pro 'AI Paste Order' option (or tap 'AI Paste Order' inside the Document Editor).",
      },
      {
        name: "Paste Text & Tap 'Extract Invoice'",
        text: "Paste the copied chat text. In 2–3 seconds, Paktura AI parses the buyer profile, line items, quantities, unit prices, discount, and shipping fee straight into the Document Editor.",
      },
      {
        name: "Review Locally Computed Totals & Share 300 DPI PNG",
        text: "Verify the deterministic Decimal totals on screen, tap Preview & Export, and send the finished 300 DPI PNG receipt back to the customer in Messenger.",
      },
    ],
    sections: [
      {
        id: "the-copy-paste-bottleneck-in-social-selling",
        heading:
          "1. Eliminating the Copy-Paste Bottleneck for Busy Online Sellers & Freelancers",
        paragraphs: [
          "When you receive thirty customer orders a day on Facebook Messenger, Instagram DM, or Viber, manually typing each buyer's name, 11-digit mobile number, barangay/city address, and five separate product rows into an invoice app takes 3 to 4 minutes per order. Across 30 orders, that is two full hours of repetitive data entry every single evening.",
          "Paktura Pro's AI Paste Order compresses that 4-minute typing chore into a 3-second paste.",
        ],
        codeExample: {
          label: "Real Taglish Messenger Chat Input vs. Auto-Extracted Paktura Invoice",
          content: `RAW CUSTOMER CHAT MESSAGE PASTED INTO PAKTURA:
"Hi sis! Pa-order po:
- 3 pcs Drip Coffee Box (Barako) @ 320 each
- 2 pcs Matcha Tin 100g @ 450
Less 100 voucher code, deliver to Maria Santos, 0917-555-0199,
Unit 14B Avida Towers BGC Taguig. Lalamove shipping 90 pesos. Bayad via GCash!"

AUTO-EXTRACTED & LOCALLY CALCULATED BY PAKTURA:
  Client Name:     Maria Santos
  Client Phone:    0917-555-0199
  Address:         Unit 14B Avida Towers BGC Taguig
  Item 1:          Drip Coffee Box (Barako) — 3 × ₱320.00 = ₱960.00
  Item 2:          Matcha Tin 100g — 2 × ₱450.00 = ₱900.00
  Subtotal:        ₱1,860.00
  Fixed Discount: -₱100.00
  Shipping Fee:   +₱90.00
  TOTAL DUE:       ₱1,850.00`,
        },
      },
      {
        id: "why-ai-never-touches-your-financial-math",
        heading:
          "2. Why Paktura Never Lets AI Calculate Your Subtotals, Taxes, or Balances",
        paragraphs: [
          "Anyone who has pasted a list of numbers into a generic LLM chatbot knows that language models predict words, not math—they frequently miscalculate percentage discounts or inclusive 12% VAT.",
          "Paktura enforces a strict architectural guardrail: the AI Edge Function returns only structured strings, quantities, and unit prices. The moment those fields enter the Document Editor, Paktura's local `FinancialCalculator` recomputes every line total, discount, tax basis point, and grand total using deterministic Decimal math on your device.",
        ],
      },
      {
        id: "ai-payment-followup-writer-taglish-english-filipino",
        heading:
          "3. Collecting Overdue Invoices Gracefully With the AI Payment Follow-Up Writer",
        paragraphs: [
          "In Filipino business culture, chasing an overdue client can feel delicate—you want to collect what you are owed promptly without damaging a long-term relationship ('nahihiya maningil').",
          "On any unpaid or partially paid invoice in Paktura Pro, tap the AI Sparkles button next to 'Mark Paid' on the Preview screen. Choose your Tone (Friendly, Professional, or Firm) and Language (English, Taglish, or Filipino). Paktura drafts a polite, context-aware reminder containing the client's name, invoice number, exact balance due, and your payment instructions, ready to copy or share to Messenger/Viber in one tap.",
        ],
        proTip:
          "Paktura Pro includes 150 AI assists per month for just ₱99/month, and our server-side Edge Function validates your input first so blank or invalid requests never consume your monthly quota.",
      },
    ],
    faqs: [
      {
        question: "Does Paktura upload my entire database to AI servers?",
        answer:
          "Never. AI features are strictly opt-in and only run when you explicitly tap 'AI Paste Order' or 'AI Payment Follow-Up'. Only the specific text snippet you paste (or the single invoice metadata for a reminder) is transmitted over HTTPS to our authenticated Edge Function.",
      },
      {
        question: "Can I edit the fields after AI Paste Order extracts them?",
        answer:
          "Yes. AI Paste Order populates the standard Document Editor fields, where you can review, edit, add catalog items, adjust taxes, or change the currency before saving.",
      },
      {
        question: "How many AI assists are included in Paktura Pro?",
        answer:
          "Paktura Pro (₱99/month) includes up to 150 AI assists per month across AI Paste Order and AI Payment Follow-Up Writer.",
      },
      {
        question: "What happens if I am offline when I want to create an invoice?",
        answer:
          "Manual invoice creation, catalog lookup, client autofill, template switching, PDF export, and 300 DPI PNG export always work 100% offline. Only the optional AI text extraction button requires an active internet connection.",
      },
    ],
    relatedSlugs: [
      "how-to-send-300-dpi-png-receipts-messenger-viber-whatsapp",
      "how-to-track-downpayments-partial-payments-and-overdue-invoices",
      "best-offline-invoice-and-resibo-maker-app-philippines-2026",
    ],
  },

  // ============================================================================
  // ARTICLE 9
  // ============================================================================
  {
    slug: "how-to-write-professional-price-quotations-with-client-conforme",
    title:
      "How to Create Winning Price Quotations & Project Proposals With a Client Conforme Block",
    excerpt:
      "Guide to all 9 Paktura PDF & PNG templates, custom #HEX brand color psychology, and how to use the Proposal Sheet template with a Client Conforme signature block to win B2B deals.",
    category: "B2B Proposals & Quotations",
    readTime: "11 min read",
    wordCount: 1540,
    publishedAt: "2026-11-27",
    updatedAt: "2026-11-28",
    targetKeywords: [
      "quotation maker app philippines",
      "how to make price quotation ph",
      "proposal template with conforme philippines",
      "contractor estimate app ph",
      "freelance proposal generator",
      "invoice template with custom brand color",
    ],
    keyTakeaways: [
      "Sending a structured Price Quotation with a clear 'Valid Until' date and 'Client Approval (Conforme)' signature block dramatically increases B2B close rates.",
      "Paktura includes 9 distinct templates (5 Free + 4 Pro) and a live Brand Color Picker (12 curated presets + custom #HEX input).",
      "Quotation terminology ('PREPARED FOR', 'Valid Until', 'QUOTED TOTAL') is standardized across every template.",
      "Once signed, convert any Quotation into a numbered Invoice in 1 tap without re-typing a single line item.",
    ],
    comparisonTable: {
      caption:
        "Complete Guide to All 9 Document Templates in Paktura (Free & Pro)",
      headers: [
        "Template Name",
        "Plan Tier",
        "Page Format",
        "Best Business Use Case",
      ],
      rows: [
        [
          "1. Modern Minimal",
          "Free Plan",
          "A4 Vector PDF & 300 DPI PNG",
          "Clean fintech layout for daily B2B & freelance invoicing",
        ],
        [
          "2. Classic Corporate",
          "Free Plan",
          "A4 Vector PDF & 300 DPI PNG",
          "Formal accounting layout with bordered tables & TIN prominence",
        ],
        [
          "3. Social Seller Card",
          "Free Plan",
          "4:5 Mobile Portrait Card",
          "Facebook Messenger, Instagram DM, Viber & WhatsApp sellers",
        ],
        [
          "4. Thermal 58mm",
          "Free Plan",
          "58mm Continuous Roll",
          "Portable pocket Bluetooth thermal printers & delivery riders",
        ],
        [
          "5. Thermal 80mm",
          "Free Plan",
          "80mm Continuous Roll",
          "Countertop retail POS thermal printers, cafés & hardware shops",
        ],
        [
          "6. Executive Split",
          "Paktura Pro",
          "A4 Vector PDF & 300 DPI PNG",
          "Two-tone dark header banner for consulting firms & agencies",
        ],
        [
          "7. Creative Studio",
          "Paktura Pro",
          "A4 Vector PDF & 300 DPI PNG",
          "Editorial accent sidebar & oversized totals for design/media studios",
        ],
        [
          "8. Compact Ledger",
          "Paktura Pro",
          "A4 High-Density Grid",
          "Wholesale suppliers, hardware & multi-SKU orders with # row indices",
        ],
        [
          "9. Proposal Sheet",
          "Paktura Pro",
          "A4 Executive Proposal",
          "B2B Quotations with 'Prepared By' + 'Client Approval (Conforme)' boxes",
        ],
      ],
    },
    howToTitle:
      "How to Design a Branded Price Quotation With a Client Conforme Block",
    howToSteps: [
      {
        name: "Swipe to 'Active Quotations' on the Home Hero Carousel",
        text: "On the Paktura Home screen, swipe the top blue summary card to the third slide ('Active Quotations') and tap 'New Quotation →'.",
      },
      {
        name: "Add Scope Items, Validity Date & Terms",
        text: "Select your prospective client, add your itemized deliverables or service milestones, pick a 'Valid Until' expiration date, and specify your downpayment requirements in Terms & Notes.",
      },
      {
        name: "Select the 'Proposal Sheet' Template & Your #HEX Brand Color",
        text: "On the Document Preview screen, choose the 'Proposal Sheet' template (or 'Executive Split' / 'Classic Corporate') and pick your brand color from the 12 presets or custom #HEX color dialog.",
      },
      {
        name: "Export Vector A4 PDF for Signature & Convert to Invoice When Approved",
        text: "Tap 'Export PDF' to send the formal proposal to your client. Once they sign the 'Approved By (Client Conforme)' box, open the Quotation and tap 'To Invoice' to bill them immediately.",
      },
    ],
    sections: [
      {
        id: "anatomy-of-a-high-converting-philippine-quotation",
        heading:
          "1. The 5 Essential Elements of a High-Converting B2B Quotation in the Philippines",
        paragraphs: [
          "When you bid on a commercial contract in the Philippines—whether it is an office fit-out, corporate catering event, solar installation, marketing retainer, or software build—procurement officers compare 3 to 5 competing quotes side by side. Proposals typed inside an informal email body or chat message rarely win high-margin deals.",
          "A winning Philippine Price Quotation includes five essential components:",
        ],
        bullets: [
          "Complete Vendor Header & Tax Identity: Your business logo, trade name, physical address, phone/email, and TIN / Registration ID.",
          "Sequential Quotation Reference & 'Valid Until' Date: Protects your margins against supplier price increases and creates natural urgency for the client to sign before the quote expires.",
          "Granular Itemized Breakdown: Clear quantities, unit measurements (lot, sqm, pax, hrs, pcs), unit prices, and explicit tax treatment (12% VAT Inclusive, Exclusive, or Non-VAT).",
          "Payment Schedule & Bank/GCash Details: Spells out your 50% mobilization downpayment and progress billing milestones upfront.",
          "Dual 'Prepared By' & 'Approved By (Client Conforme)' Signature Block: Gives the decision-maker a dedicated place to sign and date their acceptance, turning your estimate into a documented purchase commitment.",
        ],
      },
      {
        id: "live-brand-color-customizer",
        heading:
          "2. Matching Your Corporate Identity With Paktura's Live #HEX Brand Color Picker",
        paragraphs: [
          "Visual consistency builds brand recall. On Paktura's Document Preview screen, you don't have to dig into settings menus to see how different brand colors look on your proposal.",
          "A live color swatch bar sits directly above the template selector. Tap between 12 curated business palettes (Electric Blue, Royal Navy, Emerald, Teal, Violet, Rose, Amber, Slate, Crimson, Indigo, Forest, Bronze) or tap the Custom `#HEX` pill (Pro) to enter your exact 6-digit corporate hex color. The PDF and 300 DPI PNG preview re-renders live in milliseconds.",
        ],
        proTip:
          "Your selected template and brand color are saved directly to that document in your SQLCipher database and also update your default preference for future documents.",
      },
    ],
    faqs: [
      {
        question: "Does creating Quotations count against the Free Plan's 2-Invoice monthly limit?",
        answer:
          "No! Both Price Quotations and Official Receipts are 100% unlimited on Paktura's Free Plan. Only Invoices (up to 2 per calendar month on Free, unlimited on Pro) count toward the monthly invoice cap.",
      },
      {
        question: "Which template includes the 'Approved By (Client Conforme)' signature box?",
        answer:
          "The Paktura Pro 'Proposal Sheet' template includes a dedicated side-by-side 'Prepared By' (with your drawn signature) and 'Approved By (Client Conforme — Signature over Printed Name & Date)' block.",
      },
      {
        question: "Can I use custom #HEX colors on any template?",
        answer:
          "Yes. Every color-enabled template (Modern Minimal, Classic Corporate, Social Card, Executive Split, Creative Studio, Compact Ledger, and Proposal Sheet) dynamically themes its headers, badges, table accents, and total cards to your chosen #HEX color.",
      },
      {
        question: "What happens when a client approves my Quotation?",
        answer:
          "Open the Quotation in Document Preview and tap 'To Invoice'. Paktura converts the Quotation into an active Invoice with the next sequential INV- number in a single tap.",
      },
    ],
    relatedSlugs: [
      "invoice-vs-official-receipt-vs-quotation-philippines-guide",
      "how-to-track-downpayments-partial-payments-and-overdue-invoices",
      "best-offline-invoice-and-resibo-maker-app-philippines-2026",
    ],
  },

  // ============================================================================
  // ARTICLE 10
  // ============================================================================
  {
    slug: "why-offline-sqlcipher-encrypted-billing-beats-cloud-only-apps",
    title:
      "Why Offline-First AES-256 Encrypted Billing Apps Protect Your Business Better Than Cloud-Only Tools",
    excerpt:
      "Deep dive into Paktura's defense-in-depth security architecture: 256-bit SQLCipher full-database encryption, Android Keystore / iOS Keychain, Biometric App Lock, Eye amount masking, and PBKDF2 .bak backups.",
    category: "Security & Data Privacy",
    readTime: "11 min read",
    wordCount: 1580,
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    targetKeywords: [
      "encrypted invoice app",
      "secure billing app philippines",
      "offline accounting app with biometric lock",
      "hide revenue amount invoice app",
      "sqlcipher flutter business app",
      "data privacy act philippines billing app",
    ],
    keyTakeaways: [
      "Every page of Paktura's local SQLite database is encrypted at rest using 256-bit AES SQLCipher (`sqlcipher_flutter_libs`).",
      "Your 256-bit database key is generated via `Random.secure()` CSPRNG and stored exclusively in hardware-backed Android Keystore (`EncryptedSharedPreferences`) or iOS Keychain (`first_unlock_this_device`).",
      "The 1-tap Eye privacy toggle masks all peso amounts across Dashboard, Analytics, Payment Alerts, Client History, and Settings when you are in public.",
      "Portable `.bak` backup files use PBKDF2-HMAC-SHA256 (120,000 iterations) + AES-256-GCM authenticated encryption.",
    ],
    comparisonTable: {
      caption:
        "Paktura's 6-Layer Defense-in-Depth Security & Privacy Architecture",
      headers: [
        "Security Layer",
        "Cryptographic / OS Mechanism",
        "What Threat It Protects Your Business Against",
      ],
      rows: [
        [
          "1. Local Database at Rest",
          "SQLCipher 256-bit AES Full-Database Encryption (`PRAGMA key`)",
          "Prevents anyone from reading your invoices or client list even if raw phone storage is extracted",
        ],
        [
          "2. Key Management",
          "32-byte CSPRNG key in Android Keystore / iOS Secure Enclave Keychain",
          "Ensures encryption keys are hardware-bound and excluded from unencrypted device backups",
        ],
        [
          "3. Public Screen Shoulder-Surfing",
          "1-Tap Eye Amount Toggle (`••••••`) + Multitasking App-Switcher Blur",
          "Stops onlookers in cafés, shops, or meetings from seeing your monthly revenue",
        ],
        [
          "4. Physical Device Access",
          "Biometric (Fingerprint / Face ID) & Device PIN App Lock with Auto-Lock Timer",
          "Blocks unauthorized access if you hand your phone to a staff member or family member",
        ],
        [
          "5. Portable `.bak` File Backups",
          "PBKDF2-HMAC-SHA256 (120,000 iterations) + AES-256-GCM + 128-bit MAC tag",
          "Guarantees offline backup files cannot be decrypted or tampered with without your passphrase",
        ],
        [
          "6. Optional Cloud Sync",
          "TLS 1.3 + SHA-256 Checksum + Row-Level Security (`auth.uid() = user_id`)",
          "Isolates your cloud backup snapshot so only your authenticated account can read or restore it",
        ],
      ],
    },
    howToTitle:
      "How to Harden Your Paktura Financial Vault in 3 Steps",
    howToSteps: [
      {
        name: "Use the 1-Tap Eye Icon When Opening the App in Public",
        text: "Tap the Eye icon in the top-right corner of the blue Hero card on the Home screen. Every monetary total across the Home carousel, Recent Documents, Analytics, Payment Alerts, Client Order History, and Settings is immediately replaced with '••••••'.",
      },
      {
        name: "Enable Biometric / PIN App Lock in Settings",
        text: "Go to Settings → Security & Vault and toggle 'Biometric / PIN App Lock' ON. Choose your Auto-Lock Delay (Immediate, After 1 min, or After 5 min) or tap 'LOCK NOW' to lock your vault immediately.",
      },
      {
        name: "Create an Encrypted Offline .bak Backup or Enable Cloud Sync",
        text: "In Settings → Security & Vault, tap 'Export .bak' and enter a strong passphrase to save an AES-256-GCM encrypted backup file, or sign in to Cloud Sync for automatic cross-device backup.",
      },
    ],
    sections: [
      {
        id: "why-plaintext-sqlite-databases-are-a-business-risk",
        heading:
          "1. Why Ordinary Billing Apps That Use Plaintext SQLite Put Your Business at Risk",
        paragraphs: [
          "Your invoicing app holds the crown jewels of your business: your complete customer directory, phone numbers, home and office addresses, item pricing, tax identification numbers, and exact monthly income. Yet 95% of mobile invoice apps store all of those records inside an unencrypted, plaintext `.sqlite` file in the app's data folder—or upload your entire ledger in plaintext to third-party ad-tracking servers.",
          "Paktura takes a zero-compromise approach modeled after mobile banking apps. Before a single table is created on your phone, Paktura initializes SQLCipher 256-bit AES encryption across the entire SQLite database file, including write-ahead logs (`-wal`).",
        ],
      },
      {
        id: "eye-privacy-toggle-and-biometric-app-lock",
        heading:
          "2. Shoulder-Surfing Protection: The 1-Tap Eye Toggle, Biometric Lock & App-Switcher Blur",
        paragraphs: [
          "Security isn't just about hackers; it is also about everyday privacy when you are issuing a receipt in front of a walk-in customer or working in a busy café:",
        ],
        bullets: [
          "Global 1-Tap Eye Masking: Tapping the Eye toggle on the Home card masks every currency figure across the entire app—including Dashboard KPIs, Recent Document cards, 6-month Analytics charts, Payment Due Alerts, Client Lifetime Billed/Paid summaries, and Settings.",
          "OS Multitasking Privacy Shield: Whenever Paktura enters the background or the Android/iOS app switcher, an automatic Gaussian blur shield (`BackdropFilter`) covers the financial UI so your numbers are never captured in OS recents thumbnails.",
          "Biometric & Device PIN Gate: When enabled, Paktura verifies your Fingerprint, Face ID, or OS device PIN via `local_auth` before revealing your workspace.",
        ],
      },
      {
        id: "cryptographic-portable-backups-and-data-sovereignty",
        heading:
          "3. True Data Sovereignty: Passphrase-Encrypted `.bak` Files & Instant Account Deletion",
        paragraphs: [
          "With Paktura, you own your data 100%. You can export your entire encrypted SQLCipher vault at any time as a portable `.bak` file protected by a custom `PAKTURA_BAK1` binary envelope using PBKDF2-HMAC-SHA256 (120,000 iterations), a 128-bit cryptographic salt, a 96-bit nonce, and AES-256-GCM authenticated encryption.",
          "And if you ever decide to stop using Paktura, we comply fully with Google Play's User Data Policy and the Philippine Data Privacy Act of 2012 (RA 10173): go to Settings → App & Support → Delete Account & Data and type `DELETE` to permanently wipe your cloud account, cloud backups, and local encrypted database immediately.",
        ],
        proTip:
          "When restoring an encrypted .bak file, Paktura verifies the AES-GCM authentication tag and SQLite header magic bytes before replacing your local vault, and automatically cleans up any stale WAL/SHM journal files.",
      },
    ],
    faqs: [
      {
        question: "Is SQLCipher AES-256 encryption enabled on the Free Plan too?",
        answer:
          "Yes. Every Paktura installation—both Free Plan and Paktura Pro, whether in Guest Mode or signed in—uses the exact same 256-bit SQLCipher encrypted local vault, Biometric App Lock, and Eye privacy toggle.",
      },
      {
        question: "What happens if I forget the passphrase for an exported .bak file?",
        answer:
          "Because `.bak` files are encrypted locally with AES-256-GCM using a key derived directly from your passphrase via PBKDF2-HMAC-SHA256, nobody (not even Paktura) can decrypt a `.bak` file without your passphrase. Always store your backup passphrase safely or enable Cloud Sync as a secondary backup.",
      },
      {
        question: "Does Paktura disable Android auto-backup of plaintext files?",
        answer:
          "Yes. Paktura explicitly configures `android:allowBackup=\"false\"` and `android:fullBackupContent=\"false\"` in `AndroidManifest.xml` so the OS never uploads unencrypted app files or keystore preferences to third-party cloud drives.",
      },
      {
        question: "Where can I read Paktura's full Google Play Data Safety & Privacy Policy?",
        answer:
          "You can read our complete Privacy Policy inside the app under Settings → Privacy Policy or on the web at https://paktura.click/privacy-policy.",
      },
    ],
    relatedSlugs: [
      "best-offline-invoice-and-resibo-maker-app-philippines-2026",
      "multi-currency-invoicing-for-filipino-freelancers-and-vas",
      "how-to-track-downpayments-partial-payments-and-overdue-invoices",
    ],
  },
];

export function getArticleBySlug(slug: string): SeoArticle | undefined {
  return SEO_ARTICLES.find((a) => a.slug === slug);
}

