# Business Document Maker (toolvanta-dockit.netlify.app)

Business Document Maker is a set of 18 browser tools that let shops, contractors, suppliers, salons, tailors and bakeries make their everyday paperwork: quotations, invoices, receipts, purchase orders, challans, labels, price lists, cards, certificates and vouchers. Four tools are finished today (quotation, receipt, purchase order and invoice); everything runs in the browser and no business or customer data is uploaded. This README is the build prompt: an AI agent given only this file should be able to finish the site to a high standard.

## 1. Project at a glance

| Item | Value |
|---|---|
| Folder | `.` (repo root) |
| Live URL | https://toolvanta-dockit.netlify.app |
| Category | B. PDF & Documents |
| Sister projects | PDF Studio (`apps/pdfweave`, pdfweave.netlify.app), Docs Kit (`apps/fileconvertly`, fileconvertlab.netlify.app), Office Letter Generator (`apps/letterkit`, letterkit.netlify.app), Printables (`apps/printkit`, toolvanta-printkit.netlify.app) |
| Local dev port | 4192 (`npm run dev`, then http://localhost:4192) |
| Tools ready | 4 of 18: Quotation maker for contractors (`/`), Receipt generator, Purchase order maker, Invoice generator for small shops |
| Audience 1: small shops and traders | A hardware shop in Gujranwala or a mobile accessories stall in Saddar issuing invoices and receipts with NTN or STRN, printing price tags and a shop hours sign |
| Audience 2: contractors and service providers | A plumber, electrician, solar installer or interior contractor sending itemised quotes with validity dates, then converting the accepted quote into an invoice |
| Audience 3: suppliers and distributors | Issuing purchase orders to vendors, delivery challans with goods, and courier shipping labels for COD parcels |
| Audience 4: service businesses with a counter | Salons, tailors, bakeries and cafes needing a price list or menu, measurement cards, custom cake order forms, loyalty cards and gift vouchers |
| One-line promise | Make proper business paperwork in minutes, in English or Urdu, with nothing sent to anyone's server. |

## 2. Prompt for the AI agent

You are building Business Document Maker at toolvanta-dockit.netlify.app, inside a Next.js monorepo (`.` (repo root)). The goal: a small business owner opens the site on a phone or a shop counter PC and produces a correct, good-looking document (quotation, invoice, receipt, PO, challan, label, price list, card, certificate, voucher) ready to print, send as PDF or share on WhatsApp, without an account and without their customer list living on someone else's server.

The users are owners and staff of small shops, contractors, suppliers, salons, tailors and bakeries, mostly in Pakistan, India, the Gulf and among South Asian businesses abroad. They think in PKR, lakh and crore, often want Urdu or Arabic next to English, print on A4, A5 or 80 mm thermal printers, and judge a tool by whether the printout looks like it came from a real company.

The standard to beat is the free online invoice generators and template sites that are built for US freelancers, put their own branding on the PDF, need a sign-up to save, and cannot do Urdu, amount in words in lakh and crore, or thermal paper. Also beat the "download a Word template" sites: here the totals compute themselves and the layout never breaks.

Four tools already work (quotation, receipt, purchase order, invoice) and share one engine: `app/_components/DocumentTool.tsx`, `DocExtrasDrawer.tsx` and `lib/receiptdesk/` (document model, totals, amount in words, pdf-lib export, QR, IndexedDB and localStorage storage, with tests in `doc.test.ts`). Keep their features, fix the gaps listed under "Upgrades", and build the 14 remaining tools on the same profile, client and item data so a business sets itself up once.

Hard constraints:

- Browser only: no server, uploads, database or paid API. pdf-lib, qrcode and a barcode library run client side.
- Next.js static export; content rendered at build time; tools as client islands.
- English plus 10 locales (es, pt, fr, de, ru, ar, ur, hi, id, zh), with RTL for Arabic and Urdu and Urdu text that also prints correctly in PDFs.
- The identity in section 5: Playfair Display and IBM Plex Sans, ledger navy `#1E3A8A` with brushed gold, the split layout and the double ledger rule. Replace Inter, Poppins, `#a57bea` and `bills.css` colours.
- SEO from sections 7 and 8; the quality bar in section 9.

Order of work: identity and shell first; then the upgrades to the four finished tools (Urdu-capable PDF first); then the remaining tools in the build order in section 3; then locales; then SEO, legal pages and deploy.

Never invent tax rates or legal requirements. Any rate or rule shown must come from a dated data file with its source.

## 3. Tools and features

| Tool | Route | Status | Priority |
|---|---|---|---|
| Quotation maker for contractors | `/` | Finished | P1 |
| Shop price list and menu maker | `/shop-price-list-and-menu-maker/` | Coming soon | P2 |
| Receipt generator | `/receipt-generator/` | Finished | P1 |
| Delivery challan maker | `/delivery-challan-maker/` | Coming soon | P1 |
| Purchase order maker | `/purchase-order-maker/` | Finished | P1 |
| Shipping label maker | `/shipping-label-maker/` | Coming soon | P1 |
| Bilingual business card maker | `/bilingual-business-card-maker/` | Coming soon | P2 |
| Letterhead maker | `/letterhead-maker/` | Coming soon | P2 |
| Certificate maker | `/certificate-maker/` | Coming soon | P2 |
| Loyalty card maker | `/loyalty-card-maker/` | Coming soon | P3 |
| Price tag and barcode label printer | `/price-tag-and-barcode-label-printer/` | Coming soon | P2 |
| Shop hours sign maker | `/shop-hours-sign-maker/` | Coming soon | P3 |
| Salon price list maker | `/salon-price-list-maker/` | Coming soon | P3 |
| Tailor measurement card | `/tailor-measurement-card/` | Coming soon | P3 |
| Bakery order form maker | `/bakery-order-form-maker/` | Coming soon | P3 |
| Invoice generator for small shops | `/invoice-generator-for-small-shops/` | Finished | P1 |
| Visiting card QR maker | `/visiting-card-qr-maker/` | Coming soon | P2 |
| Gift voucher maker | `/gift-voucher-maker/` | Coming soon | P3 |

### Shared engine of the four finished tools

All four finished tools use `DocumentTool` with a `kind` (quotation, receipt, purchase order, invoice). These features are shared and real today:

- **Line items:** description, quantity, unit price, discount % (0 to 100) and tax %, each line rounded to 2 decimals (discount off the amount, tax on the discounted amount). A "Credit line" checkbox allows a negative amount. Lines can be added and removed.
- **Totals:** document discount as a percentage or fixed amount, shipping or other charges, amount paid. The summary shows subtotal, line discount, document discount, tax grouped by rate, shipping, total, paid and balance due, or change/advance when overpaid. All amounts are rounded to 2 decimals; currency is free text (default PKR).
- **Validation messages** such as "Line 2: enter a quantity and price of 0 or more (discount up to 100%)." The Download PDF button is disabled while an error shows.
- **Amount in words:** crore and lakh style for PKR, INR, RS and BDT (paisa); international style for other currencies (cents), with currency names for known codes (Rupees, US Dollars, Euros, Pounds, Saudi Riyals).
- **PDF export:** built in the browser with pdf-lib, Helvetica, selectable text, multi-page; includes logo, title, number and dates, From and To blocks, line table, summary, amount in words, optional payment QR and notes. It is simpler than the on-screen preview: no template style, no signature image, no extra header fields, and party lines cut at 44 characters.
- **Print Preview** uses the browser print dialog on the live preview.
- **Template selector** (Classic, Modern accent, Compact), paper A4 or US Letter, and an Urdu/EN labels checkbox that adds Urdu captions in the preview.
- **Payment QR:** paste a payment link or Raast IBAN and a 160 px QR appears in the preview and PDF.
- **URL prefill:** `?currency=` and a `?lines=` JSON array of description, quantity, price, discount and tax.
- **Drafts:** autosave 450 ms after the last edit to `invoice-and-billing:draft:{kind}`, restored on the next visit; a corrupt draft is ignored.
- **History:** Save to History stores the document (replacing an entry with the same type and number). The History panel has search by number, client or type, a status selector (draft, sent, paid, overdue, accepted, rejected), Open, duplicate with the next number, delete, and Export Register CSV (type, number, date, party, status, total, paid, balance). History lives in IndexedDB (`make_bills_v1`) with a localStorage copy of the latest 80 records.
- **Clients and items:** saved clients (max 100) and items (max 150) in localStorage under `make-bills:` keys; the Clients and Items panel inserts a saved client or item with description, price, tax, SKU and unit.
- **Business Profile:** name and address, NTN/STRN/tax ID, bank details or IBAN, logo, signature, saved locally; images downscaled to 420 px and about 280 KB. New starts a fresh document with the next number from history and the From block filled from the profile.
- **Export JSON and Import JSON** move a document between browsers ("This file is not valid JSON." or "This JSON is not a saved document." on a bad file).
- **Privacy:** no document, logo or client data is uploaded.
- **Tests:** `lib/receiptdesk/doc.test.ts` covers the document maths.

### Quotation maker for contractors (`/`) - Finished

Existing features:

- Quotation number (default `QUO-0001`), date, validity terms (Valid 15 days, Valid 30 days or a custom date) that set "Valid until" from the issue date, currency, From block and "Quote for" customer block.
- Notes and terms text, plus the optional payment QR link or Raast IBAN.
- An expiry banner when "Valid until" has passed ("this quotation is marked expired").
- The preview ends with a "Customer Acceptance & Signature" line and shows the saved signature image.
- Convert to Invoice: makes a draft invoice with the next INV number from history, Net 15 terms, a due date, draft status and a reference to the quotation number, saved as the invoice draft (`invoice-and-billing:draft:invoice`); the invoice generator then exports it.
- All shared engine features above.

Upgrades:

1. Urdu and Arabic text in the PDF: embed Noto Naskh Arabic or Noto Nastaliq Urdu subset with fontkit and shape text (harfbuzzjs), so a customer name in Urdu prints in the PDF and not only the preview.
2. PDF matches the preview: carry the chosen template, the signature image, the acceptance block and full party lines (wrap instead of cutting at 44 characters).
3. Sections and optional items: group lines under headings ("Civil work", "Electrical") with subtotals, and mark lines as optional so the client sees "Total with options".
4. Payment schedule block: milestones as percentages (for example 50 percent advance, 30 percent at roof level, 20 percent on handover) that must add up to 100, printed under the total.
5. Revision numbers: "QUO-0012 Rev 2" with the previous revision kept in history and a change summary.
6. Share link for WhatsApp: a "Send on WhatsApp" button that opens `wa.me` with a short text summary (number, total, validity); the PDF is attached by the user, nothing is uploaded.
7. Material rate import: paste a CSV of items with rates to fill the item list in one go.

### Receipt generator (`/receipt-generator/`) - Finished

Existing features:

- Receipt number (default `RCT-0001`), date, currency, "Received by" and "Received from" blocks, amount received, notes.
- Payment method: Cash, Bank Transfer, Cheque, JazzCash / Easypaisa or Card, with a reference or transaction ID and an optional linked invoice number, both printed.
- Simple receipt mode hides the item table and prints "Received with thanks" with the amount and "Received for / Notes"; the amount must be above 0 ("Receipt amount paid must be greater than 0.").
- Load Rent Receipt Preset: simple mode, placeholder landlord and tenant blocks, a default 65,000 by Bank Transfer and a monthly-rent note for the current month.
- Full mode keeps the line table with all shared engine maths.
- Paper: A4, US Letter, A5 slip (420 x 595 pt) and 80 mm thermal (226 pt wide page, compact layout without the second party column or the quantity and rate columns).
- Batch CSV to ZIP: paste rows of Payer Name, Description, Amount, Method, Date (header plus at least one row; plain comma splitting, so no commas inside fields) and get `receipt-batch.zip` with one simple-mode PDF per payer, numbered `RCT-B001` onward, using the saved profile, logo and currency.
- All shared engine features above.

Upgrades:

1. Proper CSV parsing with quoted fields (Papa Parse or a tested small parser) so "Ali, Ahmed & Sons" works, plus a preview table before the ZIP is built.
2. Thermal printing that really fits: a 58 mm option, monospaced column layout for 80 mm, and print CSS with `@page { size: 80mm auto }` tested on at least one real thermal printer.
3. Rent receipt fields: property address, month covered, tenant CNIC (optional, masked on print to the last 4 digits), and a revenue stamp box where the visitor's local practice needs one (check before launch; do not state a legal threshold without a source).
4. Donation receipt preset for mosques, madrassas and trusts with a "purpose" field and an organisation registration number field.
5. Urdu PDF output as in the quotation upgrades.
6. Duplicate copy: print "Customer copy" and "Office copy" on one A4 sheet.

### Purchase order maker (`/purchase-order-maker/`) - Finished

Existing features:

- PO number (default `PO-0001`), date, delivery date, currency, Buyer block, Vendor block (required before PDF: "Enter vendor details before exporting a Purchase Order PDF."), and a separate Ship to address.
- Delivery terms (for example FOB, Ex-Works, within 7 days), Requested by and Approved by names; the preview ends with an "Approved by" signature line and the saved signature.
- Line items with description, SKU or part number, unit (pcs, kg and so on, shown next to the quantity), quantity, rate, discount %, tax % and received quantity.
- Status badge: draft (nothing received), partial, or closed (received at least the ordered total), computed from received quantities.
- Warning "Received quantity exceeds ordered quantity on one or more PO lines." when over-received.
- GRN Mode switches the preview title to "Goods Received Note (GRN)" so the same sheet prints as a receiving note, and back.
- All shared engine features above.

Upgrades:

1. Convert PO to delivery challan and to invoice, carrying lines and references, the same way Quotation converts to Invoice.
2. GRN as its own record with received date, received by, and rejected quantity with a reason, rather than only a title swap.
3. Vendor list separate from customer list, with vendor NTN and payment terms.
4. Partial delivery history: several GRNs per PO with a running received total.
5. Approval levels: "Prepared by", "Checked by", "Approved by" with dates.
6. Urdu PDF output and full-width party lines as in the quotation upgrades.

### Invoice generator for small shops (`/invoice-generator-for-small-shops/`) - Finished

Existing features:

- Invoice number (default `INV-0001`, next number from history on New), issue date, currency, From block and "Bill to" block with auto text direction for Urdu names.
- Payment terms: Due on receipt, Net 7, Net 15, Net 30 or Net 45, or a custom due date; changing issue date or terms recalculates the due date.
- Amount paid with Balance due or Change / Advance in the summary; status (draft, sent, paid, overdue) per saved record in History.
- The Urdu/EN labels checkbox adds Urdu captions in the preview, including a bilingual "انوائس / Invoice" title and Total label.
- Business Profile (NTN/STRN/tax ID, bank or IBAN, logo, signature) fills the From block; it prints in the preview and the logo in the PDF.
- All shared engine features above.

Upgrades:

1. Urdu and Arabic in the PDF itself, not only the preview (shaped, embedded font).
2. Sales tax invoice layout: a template with the fields a registered seller typically shows (seller and buyer NTN/STRN, value excluding tax, rate, tax amount, value including tax per line). Rates and required fields must come from a dated `lib/data/tax.ts` with a source (FBR publications) and a "last checked" date; never hard-code a rate in copy.
3. Recurring invoices: duplicate monthly with the next number and the month in the description.
4. Customer statement: all invoices and receipts for one client in a date range with the running balance, from History.
5. Thermal 80 mm invoice layout for counter sales (reuse the receipt thermal layout).
6. WhatsApp share text and a payment QR that encodes a Raast-compatible payload where a published spec exists (check State Bank of Pakistan Raast documentation before building).
7. Multi-currency with a manual exchange rate field and the PKR equivalent printed, with no live rate fetched.

### Shop price list and menu maker (`/shop-price-list-and-menu-maker/`) - Coming soon

- **Default flow:** pick "Cafe menu" or "Shop price list", type a few items, see an A4 printable list with categories and dotted leaders to the price; print or download PDF and PNG.
- **Inputs and controls:** title, shop name, logo; categories with items (name, optional Urdu name, description, price, optional second price for half or full); currency symbol (Rs, PKR, AED, SAR, none); paper A4, A5, A3, or "Social post" 1080 x 1350 px; columns 1 to 3; font size 9 to 16 pt.
- **Outputs:** PDF, PNG for WhatsApp status or Instagram, print; CSV export of the item list.
- **Advanced options:** import items from CSV or from the saved items list; "Last updated" date line; veg or spicy markers as small drawn icons, not emoji.
- **Validation and edge cases:** prices with commas and decimals in the locale format; long item names wrap without breaking the leader; overflow to a second page or column warns rather than shrinking text below 9 pt.
- **Presets and examples:** chai dhaba menu (doodh patti, karak, paratha), general store price list, mobile repair rates.
- **Formula or method:** layout uses CSS columns in the preview and the same measured layout in pdf-lib; price formatting with `Intl.NumberFormat`.
- **Privacy note:** the list autosaves to `dockit:price-list:draft`; nothing leaves the browser.

### Delivery challan maker (`/delivery-challan-maker/`) - Coming soon

- **Default flow:** load the business profile, pick a customer, add items with quantity and unit (no prices by default), fill vehicle and driver; print two copies on A4 (office and customer).
- **Inputs and controls:** challan number (`DC-0001`), date, reference PO or invoice number, consignee and delivery address, items (description, SKU, unit, quantity, number of packages, remarks), vehicle number, driver name and phone, transporter or bilty number, "Received in good condition" signature box.
- **Outputs:** PDF, print with 2 or 3 copies per set labelled "Original", "Duplicate", "Triplicate", save to the shared History with a new `challan` kind.
- **Advanced options:** show prices on or off (some buyers want a priced challan); convert challan to invoice; weight per line and total weight.
- **Validation and edge cases:** quantity must be above 0; a challan against a PO warns when quantity exceeds the PO balance; long addresses wrap.
- **Presets and examples:** a cement dealer delivering 200 bags to a site in DHA Lahore; a garment supplier sending cartons to Karachi by a goods transport company.
- **Formula or method:** reuses the document model with tax and price columns hidden; totals are quantities and packages.
- **Privacy note:** saved in the same local History and IndexedDB as other documents.

### Shipping label maker (`/shipping-label-maker/`) - Coming soon

- **Default flow:** type the receiver's name, phone, address and city; COD amount; the label renders at 4 x 6 inches with sender block and a barcode of the order number; print.
- **Inputs and controls:** label size (4 x 6 in, A6, 100 x 150 mm, 4 or 8 labels per A4 sheet); sender from profile; receiver name, phone, address, city, postal code; order number; COD amount and currency; weight; pieces; courier name text field; notes ("Fragile", "Do not bend").
- **Outputs:** print-ready PDF per label size; batch from CSV of orders; Code 128 barcode for the order number; QR with the receiver phone for the rider.
- **Advanced options:** paste orders exported from an online shop as CSV with column mapping; return address on the back.
- **Validation and edge cases:** Pakistani mobile numbers checked for 11 digits starting `03` or `+92 3`; missing city blocks export; very long addresses reduce font size to a floor of 8 pt then wrap.
- **Presets and examples:** a home clothing business shipping COD orders to Multan, Quetta and Peshawar.
- **Formula or method:** Code 128 via a small tested encoder (or `bwip-js` loaded on demand); page tiling math for 4 or 8 up on A4.
- **Privacy note:** customer addresses never leave the browser; the last batch is not stored unless "Keep this batch" is ticked (`dockit:labels:batch`).

### Bilingual business card maker (`/bilingual-business-card-maker/`) - Coming soon

- **Default flow:** type name, title, phone and shop name in English; type the Urdu or Arabic versions; front English, back Urdu or Arabic; print 10 cards on A4 with crop marks.
- **Inputs and controls:** language pair (Urdu/English, Arabic/English); layout (front/back, or both languages on one side split down the middle); card size 3.5 x 2 in (common in Pakistan) or 85 x 55 mm; logo; colours from three preset palettes or the business colour; fonts (Playfair Display or IBM Plex Sans for English, Noto Nastaliq Urdu or Noto Naskh Arabic).
- **Outputs:** print PDF with 10-up imposition and crop marks; print-shop PDF with 3 mm bleed; PNG of each side.
- **Advanced options:** QR with vCard on the back; WhatsApp link QR.
- **Validation and edge cases:** Urdu text needs shaping in PDF; text closer than 3 mm to the trim line warns; bleed setting.
- **Presets and examples:** "Hafiz Electric Works, Gujranwala", "Al Noor Perfumes, Dubai" (example names only).
- **Formula or method:** imposition grid of 2 x 5 on A4 with gutters; vCard 3.0 text for QR.
- **Privacy note:** designs saved in `dockit:business-card:designs`; nothing uploaded.

### Letterhead maker (`/letterhead-maker/`) - Coming soon

- **Default flow:** load the business profile; pick one of 4 layouts; the A4 letterhead shows logo, name, address, phone, email, NTN in the header and a footer line; download PDF and DOCX.
- **Inputs and controls:** layout (left logo, centred, right logo for Urdu, band footer); colours; fonts; which fields show; margin for the letter body.
- **Outputs:** blank letterhead PDF for printing, a DOCX with header and footer set (for typing letters in Word), a PNG header strip.
- **Advanced options:** bilingual header (English and Urdu); continuation sheet without the full header.
- **Validation and edge cases:** long addresses wrap into two lines; logos with white backgrounds on coloured bands warn.
- **Presets and examples:** a construction firm, a clinic, a school. Letters themselves are written on letterkit.netlify.app, linked from the result.
- **Formula or method:** DOCX generated with the `docx` library loaded on demand; PDF with pdf-lib.
- **Privacy note:** uses the local Business Profile; design saved locally.

### Certificate maker (`/certificate-maker/`) - Coming soon

- **Default flow:** pick "Certificate of Completion"; type recipient, course, date and signer; landscape A4 preview with a border; print or PDF.
- **Inputs and controls:** type (completion, appreciation, participation, experience letter style certificate, award); recipient name; body text with placeholders; date; up to 3 signers with name, title and signature image; logo; border style (4 drawn styles); certificate number.
- **Outputs:** PDF, PNG, batch PDF from a CSV of names (one page each, or a ZIP).
- **Advanced options:** QR with certificate number and issuer for manual verification (no online verification service); Urdu or Arabic body text.
- **Validation and edge cases:** very long names reduce font size to fit one line; missing signer image leaves a signature line.
- **Presets and examples:** a computer course in Rawalpindi, a school sports day, an internship certificate.
- **Formula or method:** text fitting by measuring width with the embedded font and stepping size down.
- **Privacy note:** names in a batch stay in memory; design saved locally.

### Loyalty card maker (`/loyalty-card-maker/`) - Coming soon

- **Default flow:** "Buy 9 get the 10th free"; logo and shop name on the front; 10 stamp circles on the back; print 10 per A4.
- **Inputs and controls:** number of stamps 5 to 20; reward text; stamp shape (circle, cup, scissors, cake drawn icons); terms line; card size; colours.
- **Outputs:** print PDF with imposition and crop marks; PNG.
- **Advanced options:** card serial numbers for each card in the batch.
- **Validation and edge cases:** more than 12 stamps switches to two rows and smaller circles; reward text length limit.
- **Presets and examples:** chai cafe, barber, car wash, bakery.
- **Formula or method:** grid layout for stamp circles; same imposition helper as business cards.
- **Privacy note:** local only.

### Price tag and barcode label printer (`/price-tag-and-barcode-label-printer/`) - Coming soon

- **Default flow:** add items with name, price and code; choose a label sheet; print price tags with Code 128 or EAN-13 barcodes.
- **Inputs and controls:** items (from saved items or CSV); label template (A4 sheets of 24, 40, 65 labels, or roll label size in mm for label printers); content (name, price, old price struck through, barcode, SKU, unit price per kg); barcode type (Code 128, EAN-13, QR); currency.
- **Outputs:** print PDF aligned to the sheet; test-print alignment page; CSV of items.
- **Advanced options:** offset calibration in mm for printers that shift; copies per item.
- **Validation and edge cases:** EAN-13 check digit computed or validated; codes with characters not allowed in EAN fall back to Code 128 with a message; prices with decimals.
- **Presets and examples:** grocery store shelf tags; garment tags with size and price; pharmacy rack labels.
- **Formula or method:** EAN-13 check digit (weights 1 and 3, mod 10), unit tested; sheet layouts from label manufacturer published dimensions, checked before launch.
- **Privacy note:** item lists saved in `make-bills:items` as today; nothing uploaded.

### Shop hours sign maker (`/shop-hours-sign-maker/`) - Coming soon

- **Default flow:** set days and times; Friday break for Jummah on by default in Pakistan presets; A4 portrait sign with large readable hours; print.
- **Inputs and controls:** each day open or closed, open and close times, breaks (Jummah, lunch, Asr); 12 or 24 hour; language (English, Urdu, both); paper A4, A5, A3; style (3 layouts).
- **Outputs:** PDF, PNG, print.
- **Advanced options:** Ramadan timing sign; "Back in 15 minutes" and "Closed for Eid" quick signs.
- **Validation and edge cases:** close time after midnight ("open till 1 am") handled; overlapping breaks rejected.
- **Presets and examples:** "Mon to Sat 10 am to 9 pm, Friday break 1 pm to 2:30 pm", a pharmacy open 24 hours.
- **Formula or method:** time ranges stored as minutes from midnight with a next-day flag; formatted with `Intl.DateTimeFormat`.
- **Privacy note:** local only.

### Salon price list maker (`/salon-price-list-maker/`) - Coming soon

- **Default flow:** choose ladies or gents salon template; services grouped (hair, face, nails, bridal) with prices; A4 or A3 poster; print or PNG.
- **Inputs and controls:** categories and services with price or price range ("from Rs 1,500"); duration in minutes; package deals; logo; colours; Urdu names.
- **Outputs:** PDF, PNG (poster and 1080 x 1350 post), print.
- **Advanced options:** "Prices effective from" date line; staff level pricing (junior, senior stylist).
- **Validation and edge cases:** price ranges where min is above max rejected; many services overflow into two columns.
- **Presets and examples:** a gents salon in Hyderabad, a bridal parlour package list.
- **Formula or method:** shares the layout engine of the shop price list maker with a salon theme.
- **Privacy note:** local only.

### Tailor measurement card (`/tailor-measurement-card/`) - Coming soon

- **Default flow:** choose shalwar kameez (gents); fill length, chest, waist, shoulder, sleeve, collar, shalwar length and paicha; print an A5 card for the customer and one for the shop.
- **Inputs and controls:** garment type (gents shalwar kameez, ladies suit, kurta, waistcoat, trousers, shirt); unit (inches, cm) with conversion; each measurement with a diagram number; customer name, phone, order number, delivery date, advance paid; design notes (collar type, cuffs, pockets) as checkboxes.
- **Outputs:** A5 or A6 card PDF, thermal 80 mm slip, saved customer measurements for the next order.
- **Advanced options:** blank card mode for printing pads; Urdu labels.
- **Validation and edge cases:** values outside plausible ranges (for example chest under 20 or over 70 inches) warn but do not block; unit switch converts and rounds to 0.25 inch or 0.5 cm.
- **Presets and examples:** an Eid rush order with a delivery date and advance.
- **Formula or method:** 1 inch = 2.54 cm exactly.
- **Privacy note:** customer measurements saved only when "Save customer" is pressed, in `dockit:tailor:customers`, with delete per customer and "Delete all".

### Bakery order form maker (`/bakery-order-form-maker/`) - Coming soon

- **Default flow:** customer name and phone, cake flavour, weight in pounds or kg, message on cake, pickup date and time, advance; print a two-part order slip.
- **Inputs and controls:** product (cake, cupcakes, sweets by kg); flavour; weight 1 to 10 lb or 0.5 to 5 kg; tiers; shape; colours; message text; photo reference (local image); price, advance, balance; pickup or delivery with address.
- **Outputs:** A5 order slip with a tear-off customer copy, thermal slip, PDF; order list for the day as a printable sheet.
- **Advanced options:** blank form pad mode; Urdu labels; allergy notes.
- **Validation and edge cases:** pickup date in the past rejected; advance above price rejected; message text length warning for small cakes.
- **Presets and examples:** a 2 lb chocolate birthday cake, an Eid mithai order by kg.
- **Formula or method:** balance = price minus advance; 1 lb = 0.45359237 kg.
- **Privacy note:** orders kept locally only when saved, in `dockit:bakery:orders`, with delete.

### Visiting card QR maker (`/visiting-card-qr-maker/`) - Coming soon

- **Default flow:** type name, phone and WhatsApp number; a card with a QR that opens a WhatsApp chat appears; print 10-up or download PNG.
- **Inputs and controls:** QR target (WhatsApp chat `wa.me`, vCard contact, Google Maps location link, website); card fields; layout (QR left, QR back side); colours; size.
- **Outputs:** print PDF, PNG card, QR alone as PNG and SVG.
- **Advanced options:** pre-filled WhatsApp message; QR error correction level (M default, H with logo in the centre).
- **Validation and edge cases:** WhatsApp number must be in international format (`92300...`) and the tool converts `0300...` for Pakistan; QR must scan, so the preview runs a decode check with a JS QR reader.
- **Presets and examples:** a home tutor, a rickshaw-hire contact, a shop with a Maps link.
- **Formula or method:** `qrcode` library already in the app; vCard 3.0.
- **Privacy note:** local only; design saved.

### Gift voucher maker (`/gift-voucher-maker/`) - Coming soon

- **Default flow:** value Rs 5,000, valid until a date, voucher code generated; elegant voucher at 210 x 99 mm (one third of A4); print 3 per A4.
- **Inputs and controls:** value or service ("One haircut and beard trim"); recipient and from names (optional); code (auto or manual); valid until; terms; logo; style.
- **Outputs:** PDF, PNG, batch of numbered vouchers from a start code, register CSV (code, value, issued date, valid until).
- **Advanced options:** QR with the code for the shop to scan; redeemed tick in the register stored locally.
- **Validation and edge cases:** expiry before issue date rejected; duplicate codes in a batch impossible by construction; value formatting per currency.
- **Presets and examples:** a salon Eid gift voucher, a restaurant dinner voucher, a bookshop voucher.
- **Formula or method:** codes from `crypto.getRandomValues` over an alphabet without look-alike characters (no 0/O, 1/I).
- **Privacy note:** the voucher register stays in `dockit:vouchers:register` with export and delete.

### Build order

1. Identity and shell; Urdu-capable PDF in the shared engine (helps all four finished tools).
2. Remaining upgrades to Invoice, Quotation, Receipt and Purchase order.
3. Delivery challan maker (same engine, high demand), Shipping label maker.
4. Price tag and barcode label printer, Shop price list and menu maker.
5. Bilingual business card maker, Visiting card QR maker (shared imposition helper), Letterhead maker.
6. Certificate maker, Gift voucher maker.
7. Salon price list maker (reuses price list engine), Tailor measurement card, Bakery order form maker, Shop hours sign maker, Loyalty card maker.

## 4. UI and UX

**Home page.** The home route is the Quotation maker, so the H1 and the split editor sit at the top. Below: the three named groups from `navGroups`: Sales documents (8 tools), Price lists & labels (5), Branding & cards (5), each as a row of document-shaped cards showing a miniature of the real output. Then "Set up your business once" (Business Profile explained), the sponsor list, two blog posts and the FAQ.

**Tool page anatomy.** Desktop: the split layout. Left column (42 percent): the form in collapsible sections (Business, Customer, Items, Totals, Notes, Output), with Clients and Items, History and Profile as drawers from a toolbar at the top of the column. Right column (58 percent): the live preview on a paper sheet at true aspect ratio, sticky, with zoom and paper size switch above it, and the action bar (Download PDF, Print, Save to History, more) fixed under the preview. The sponsor list sits below the preview in the right column on 1024 to 1439 px and in a third narrow column at 1440 px and up, never between form and preview. Under the split: How to use, explainer, FAQ, related tools.

**Mobile at 360 px.** Form and preview become two tabs ("Edit" and "Preview") with a sticky bottom bar showing the total and Download. Line items become cards with a 2 by 2 field grid. Drawers open as full-screen sheets. The sponsor list sits under the tool tabs.

**States.**

- Empty: a first visit opens with a realistic sample (for quotations, "Supply and fix 12 LED panels" for a fictional electrician in Lahore, with clearly fictional names) and a banner "This is an example. Clear it or load your profile." Clearing gives a clean form with the Business Profile prompt.
- Loading: PDF generation and batch ZIPs show "Building receipt 12 of 40" with Cancel; heavy fonts for Urdu load only when Urdu is used.
- Errors: tied to the field ("Line 2: enter a quantity and price of 0 or more"), summarised above the action bar, and the field gets focus on click.
- Success: after Download, a toast with "Save to History", "Send on WhatsApp" (text summary) and the next document in the chain ("Make the invoice", "Make a delivery challan").

**Accessibility (WCAG 2.2 AA).** Every form field has a visible label; line item tables are real tables with header cells on desktop and labelled groups on mobile; totals are announced in a polite live region when they change; drawers trap focus and return it; preview is `aria-hidden` with a "Read summary" text alternative because the form holds the same data. Keyboard: Ctrl+Enter adds a line, Ctrl+S saves to History, Ctrl+P prints.

**Autosave and reset.** Existing 450 ms draft autosave stays. A "Clear this draft" link and a "Clear all saved data" control in the Profile drawer (profile, clients, items, history) with a confirmation that says what will be deleted.

**Undo.** Removing a line or a saved record shows "Removed. Undo" for 8 seconds.

**Shareable URLs.** The existing `?currency=` and `?lines=` prefill stays and gets a "Copy link to this item list" button for repeat quotes; party details and profile never go into URLs.

**Print styles.** The preview sheet prints alone at true size with `@page` set from the paper choice (A4, Letter, A5, 80 mm). Multi-copy sets print each copy on its own page.

**Performance budget.** Under 150 KB gzip JS per tool route; pdf-lib, fontkit, harfbuzzjs, Urdu fonts, the barcode encoder and the DOCX library load on first use. LCP under 2.5 s on 4G, CLS under 0.1, INP under 200 ms (debounce preview updates; the totals maths is already cheap).

## 5. Visual identity

**Theme name: "Ledger and Nib".** Ledger navy with brushed gold: the look of a well-kept account book and a good fountain pen. Formal, trustworthy and a bit classic, so a corner shop's invoice looks like it came from an established firm.

**Fonts (2 families).**

| Role | Family | Weights | Notes |
|---|---|---|---|
| Headings, document titles in previews, totals | Playfair Display | 600, 700 | High-contrast serif for a formal letterhead feel; has Cyrillic |
| Body, forms, tables, numbers | IBM Plex Sans | 400, 600 | Tabular numerals for line items (`font-variant-numeric: tabular-nums`) |

Both fonts have Cyrillic, so `ru` keeps the same pair.

```ts
// apps/dockit/app/layout.tsx
import { Playfair_Display, IBM_Plex_Sans } from "next/font/google";

const heading = Playfair_Display({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
  preload: true,
});
const body = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "600"],
  variable: "--font-body",
  display: "swap",
  preload: false,
});
```

Inside generated PDFs the same families are embedded (subset) instead of Helvetica, with Noto Nastaliq Urdu or Noto Naskh Arabic added only when Urdu or Arabic text is present.

**Colour tokens.** Set `site.theme.accent` to `#1E3A8A` and replace the purple values in `app/bills.css`.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--tk-brand` | `#1E3A8A` | `#1E3A8A` | Header band, primary buttons, document title rule |
| `--tk-brand-ink` | `#F3E3B3` | `#F3E3B3` | Gold-cream text on navy |
| `--tk-accent-2` | `#8A6A1F` | `#D4B062` | Brushed gold for the ledger rule, totals labels, links on hover |
| `--tk-bg` | `#FAF8F3` | `#0E1424` | Page (ledger paper, night navy) |
| `--tk-surface` | `#FFFFFF` | `#172038` | Form panels, preview sheet on light |
| `--tk-ink` | `#1A1F2E` | `#ECE8DD` | Body text |
| `--tk-muted` | `#5B6070` | `#A9ADBA` | Hints, secondary labels |
| `--tk-border` | `#E2DCCB` | `#2D3856` | Hairlines, table rules |
| `--tk-success` | `#1F7A4D` | `#7DD3A8` | Paid, closed PO |
| `--tk-warning` | `#9A5B00` | `#F2C46D` | Expired quote, over-received |
| `--tk-danger` | `#B3261E` | `#F59E94` | Validation errors |
| Link on dark | n/a | `#9DB4F0` | Navy is too dark for text on dark |

Measured with `node scripts/contrast.mjs`:

| Pair | Light | Dark |
|---|---|---|
| ink on bg | 15.47:1 | 14.99:1 |
| ink on surface | 16.41:1 | n/a |
| muted on bg | 5.90:1 | 8.19:1 |
| accent-2 on bg | 4.75:1 | 8.90:1 |
| accent-2 on surface | 5.05:1 | 7.83:1 |
| brand-ink on brand | 8.11:1 | 8.11:1 |
| brand as text on bg | 9.76:1 | not used (link `#9DB4F0` is 8.93:1) |
| success on bg | 5.01:1 | 10.27:1 |
| warning on bg | 5.11:1 | 11.27:1 |
| danger on bg | 6.16:1 | 8.92:1 |

Gold `#8A6A1F` on a tinted gold panel (`#F1EBDD`) measures 4.24:1, so gold text is only used on bg or surface, never on gold tints.

**Layout: split.**

- Header: a 64 px navy band with the nib mark and "Business Document Maker" in Playfair Display 600 in gold-cream at left; a "Documents" menu button that opens a mega menu of the three groups with miniatures; language switcher (native names) and theme toggle at right.
- Home: the quotation split view first; then the three groups as rows of document miniature cards; then the Business Profile explainer.
- Tool grid: two columns, 42 and 58 percent, with a 24 px gutter, max width 1360 px; the preview column is sticky under the header.
- Panels: white form sections with 1 px `--tk-border`, 4 px radius (crisp, paper-like), section headings in Playfair 600 with a small gold numeral; the preview sheet has a real paper shadow (`0 1px 3px rgba(26,31,46,.12), 0 8px 24px rgba(26,31,46,.08)`) on the ledger-paper background.
- Icons: 1.75 px stroke outline icons with square ends, drawn to match the nib motif (nib, stamp, ledger, tag, card).

**Signature detail: the ledger rule.** Every total and every section heading sits on a double rule: a 2 px navy line with a 1 px brushed gold line 2 px below it, the way accountants double-underline a final total. It appears under the "Total" row in previews and PDFs, under section headings in the form, and as the bottom edge of the navy header. No other project uses a double accounting rule.

**Motion.** Totals count up to the new value over 160 ms when lines change; drawers slide in from the left edge of the form column (200 ms); the preview sheet cross-fades on template change (150 ms). With `prefers-reduced-motion: reduce`, totals update instantly and drawers appear without sliding.

**How this differs from its sisters.** PDF Studio (pdfweave) is cream and ribbon red with a serif display face and a sidebar of 42 tools. Docs Kit (fileconvertly) is bright office blue with a three-step wizard. Office Letter Generator (letterkit) is a sepia studio with wax seals for letters. Printables (printkit) is craft-paper orange in a magazine layout. Business Document Maker is the only navy and gold site, the only split form-and-preview layout in the category, and the only one with the accountant's double rule.

**Logo prompt.**

> A flat vector logo mark: a fountain pen nib, pointing down at 45 degrees, its tip resting on a short horizontal invoice line that ends in a small round stamp. Nib in ledger navy (#1E3A8A) with a brushed gold (#C9A54C) centre slit and breather hole; the invoice line is a navy stroke with a thin gold double underline; the stamp is a gold ring with no lettering. Geometric, flat colour, 2 px stroke at 64 px, crisp corners, no gradients, no shadows, no text. Centred on a square canvas. Readable at 16 px: nib shape and the double line only.

Negative prompt: no letters, no "$" or "Rs" signs, no calculator, no 3D, no metallic gradient, no glossy shine, no handshake, no clip-art briefcase.

Variants:

- Favicon: the nib alone in navy on a gold-cream (`#F3E3B3`) rounded square, with the gold double line under the tip.
- Horizontal lockup: mark at left, "Business Document Maker" in Playfair Display 600 in `#1A1F2E`; always the full name, never a short form.
- Dark mode: nib in `#F3E3B3`, gold `#D4B062`, on `#0E1424`.

Deliverables in `public/brand/`: `logo.svg`, `logo-dark.svg`, `lockup.svg`, `favicon.ico` (16, 32, 48), `apple-touch-icon.png` (180 x 180), `og-default.png` (1200 x 630).

## 6. Languages

English stays at the root. Ten more locales live under prefixes: `es` Spanish, `pt` Portuguese, `fr` French, `de` German, `ru` Russian, `ar` Arabic, `ur` Urdu, `hi` Hindi, `id` Indonesian, `zh` Chinese (Simplified).

**Routing.** `app/[locale]/...` with `generateStaticParams`; English slugs in every locale (`/ur/receipt-generator/`). No automatic redirects by IP or browser language; a dismissible suggestion banner, remembered in `dockit:locale-banner`.

**Messages.** Typed JSON per locale; English fallback; CI fails on missing keys. Document labels (Invoice, Quotation, Total, Balance due, Received with thanks) are separate message keys from the UI so a visitor can use an English UI and print an Urdu or Arabic document, or the reverse.

**Formatting.** Amounts through `Intl.NumberFormat` with the document currency. `ur` offers lakh and crore grouping for PKR (`1,25,000`) as a setting, default on for PKR; `hi` uses `en-IN` grouping for INR; `ar` offers Arabic-Indic or Latin digits as a setting, default Latin on documents because most Gulf invoices use Latin digits. Amount in words already supports crore and lakh in English; add Urdu words (for example "ایک لاکھ پچیس ہزار روپے") and Arabic words with tests before claiming them. Dates on documents use the locale's `Intl.DateTimeFormat` with a choice of `DD/MM/YYYY` or `DD-MMM-YYYY`.

**RTL for `ar` and `ur`.** `dir="rtl"`, logical properties; the split mirrors (form on the right, preview on the left); the line item table runs right to left but numbers, quantities, codes, phone numbers, IBANs and barcodes stay LTR inside their cells (`unicode-bidi: isolate`). The current auto text direction for Urdu names in "Bill to" is kept.

**Fonts per script.** Arabic: Noto Naskh Arabic. Urdu: Noto Nastaliq Urdu with line height 2.0 (and 1.8 inside dense tables). Hindi: Noto Sans Devanagari. Chinese: system stack. Russian: Playfair Display and IBM Plex Sans (both have Cyrillic). The same Noto fonts are embedded in PDFs when those scripts appear.

**Localised content beyond words.**

| Tool | What changes |
|---|---|
| Invoice, Quotation, Receipt, PO | Tax ID labels per country (NTN and STRN in Pakistan, GSTIN in India, TRN in UAE, VAT number in Saudi Arabia, NPWP in Indonesia); default currency; tax layout notes. Every label and rule comes from a dated data file and must be verified before launch |
| Receipt generator | Payment method list per country (JazzCash and Easypaisa for Pakistan; UPI for India; local wallets elsewhere), checked before launch |
| Shipping label maker | Phone and postal code validation per country |
| Shop hours sign maker | Jummah break default in `ur` and `ar`; Ramadan sign preset |
| Tailor measurement card | Garment presets (shalwar kameez for `ur`, `hi`; kandura or thobe for `ar`) |
| Bilingual business card maker | Language pair default (Urdu/English for `ur`, Arabic/English for `ar`, Hindi/English for `hi`) |
| Price lists | Currency symbol and number format |

**Rollout order.**

| Order | Locale | Reason |
|---|---|---|
| 1 | `ur` | Core audience is Pakistani small business; Urdu documents are a differentiator |
| 2 | `ar` | Gulf shops and South Asian businesses there; Arabic/English documents are common |
| 3 | `hi` | Indian small businesses with the same lakh and crore needs |
| 4 | `id` | Large small-business population |
| 5 | `es` | Latin American small businesses |
| 6 | `pt` | Brazil |
| 7 | `fr` | Francophone Africa traders |
| 8 | `ru` | Central Asia traders |
| 9 | `de` | Smaller fit; German invoices have strict rules that need verified templates |
| 10 | `zh` | Lowest fit for this audience |

**SEO per locale.** Native titles, descriptions, H1, intros, steps and FAQs (for example "رسید بنانے کا طریقہ" style wording checked by a native Urdu writer, "فاتورة" terms for Arabic). hreflang for all 11 plus `x-default`; sitemap per locale.

## 7. Technical SEO

- **Rendering:** static export; `page.tsx` renders H1, intro, steps, the about text, FAQ, related links and JSON-LD at build time (the finished tools already do this with `STEPS`, `FAQS` and `ABOUT`); `Tool.tsx` is the client island.
- **URLs:** trailing slashes, lowercase, one canonical per page on https://toolvanta-dockit.netlify.app.
- **Robots and sitemap:** `robots.txt` allows all and points to the sitemap index; per-locale sitemaps with hreflang and real `lastModified` (the finished tools have `lastModified: "2026-12-03"` in `site.config.ts`); coming-soon tools stay `noindex`, out of sitemaps and out of the menu.
- **Metadata:** Open Graph and Twitter cards; one OG image per tool from `scripts/fix-export.mjs` showing a miniature of that document on the navy band with the ledger rule.
- **JSON-LD:** `WebSite` and `Organization` on home; `WebApplication` per tool (`applicationCategory: "BusinessApplication"`, price 0, `operatingSystem: "Any (web browser)"`); `BreadcrumbList`; `FAQPage` only where the FAQ is visible; `HowTo` for the visible steps.
- **Error pages:** custom 404 with a tool search and the three groups.
- **Performance:** `display: "swap"`; preload only Playfair Display 600; output miniatures as AVIF or WebP with width and height; pdf-lib, fontkit, harfbuzzjs, Noto fonts, `docx` and the barcode encoder loaded on demand; batch ZIP building in a worker.
- **Headers (`netlify.toml`):** immutable cache for `/_next/static/*`, `/brand/*` and `/fonts/*`; HTML `max-age=0, must-revalidate`. `Content-Security-Policy: default-src 'self'; script-src 'self' https://www.googletagmanager.com; connect-src 'self' https://www.google-analytics.com https://*.analytics.google.com; img-src 'self' data: blob: https://www.google-analytics.com; worker-src 'self' blob:; style-src 'self' 'unsafe-inline'; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'`, plus `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`.
- **Internal links:** the document chain links (Quotation to Invoice to Receipt; PO to Challan to Invoice); each tool's related list from `site.config.ts`; the group on home; sister sites from the catalog (Letterhead maker to letterkit for letters, Certificate maker to printkit for printables, any PDF result to pdfweave for compress or sign, invoices to a money sister site such as shopcalc for margin maths).
- **Monitoring:** Search Console and Bing verification files; Lighthouse CI on home and the four finished tools at 95+; link checker in CI.

## 8. On-page SEO

The finished tools already have `h1`, `description`, `intro` and `keywords` in `site.config.ts`. Replace their en dashes and use the titles and descriptions below.

### Quotation maker for contractors (`/`)
- Intent: make a quotation or estimate as PDF.
- Keywords: quotation format, quotation maker pdf, free estimate generator, convert quotation to invoice, contractor quotation template.
- Title: `Quotation Maker for Contractors, Free PDF`
- Description: `Make an itemised quotation with tax, discounts, validity date and acceptance line, download a PDF, then convert it to an invoice. Free, nothing uploaded.`
- H1: Quotation Maker for Contractors
- Intro: Build an itemised quote with tax and a valid-until date, and download a clean PDF for your client. When they accept, turn it into an invoice in one click.
- Steps: 1. Load your profile and the client. 2. Set number, date and validity. 3. Add items, discounts and tax. 4. Download PDF or Convert to Invoice.
- FAQ: What is the difference between a quotation and an invoice? What should a quotation include? How long should a quotation be valid? How do I convert a quotation into an invoice? Is a quotation legally binding?
- Related: Invoice generator for small shops, Purchase order maker, Receipt generator.

### Shop price list and menu maker (`/shop-price-list-and-menu-maker/`)
- Intent: make a printable menu or price list.
- Keywords: menu maker free, price list maker, printable menu template, rate list maker, cafe menu design.
- Title: `Price List and Menu Maker, Print or PNG`
- Description: `Make a printable price list or cafe menu with categories, Urdu names and prices, then print it, save a PDF or a PNG for WhatsApp. Free, in your browser.`
- H1: Shop Price List and Menu Maker
- Intro: Type your items and prices and get a neat list ready for the wall or the counter. Save a PNG for WhatsApp status too.
- Steps: 1. Pick a style. 2. Add categories and items. 3. Print or download.
- FAQ: Can I add Urdu item names? What size should a counter menu be? Can I import my items? How do I show half and full prices?
- Related: Salon price list maker, Price tag and barcode label printer, Shop hours sign maker.

### Receipt generator (`/receipt-generator/`)
- Intent: make a payment, rent or cash receipt.
- Keywords: receipt maker, payment receipt generator, rent receipt template pakistan, thermal 80mm receipt maker, cash receipt format.
- Title: `Receipt Generator: Payment, Rent and Cash`
- Description: `Create payment, rent, donation or cash receipts with amount in words, payment method and reference. Print on A4, A5 or 80 mm, or download a PDF. Free.`
- H1: Receipt Generator
- Intro: Issue a proper receipt with the amount in words and how it was paid. Print a full page, an A5 slip or an 80 mm thermal receipt.
- Steps: 1. Load your profile. 2. Enter payer, amount and method. 3. Pick paper size. 4. Print or download.
- FAQ: What should a payment receipt include? How do I make a rent receipt? Can I print on a thermal printer? Can I make many receipts at once?
- Related: Invoice generator for small shops, Quotation maker, Purchase order maker.

### Delivery challan maker (`/delivery-challan-maker/`)
- Intent: make a delivery challan or note.
- Keywords: delivery challan format, delivery challan maker, delivery note template, goods delivery challan.
- Title: `Delivery Challan Maker, Free Printable PDF`
- Description: `Make a delivery challan with items, quantities, vehicle and driver details and a receiving signature box. Print office and customer copies. Free to use.`
- H1: Delivery Challan Maker
- Intro: List the goods going out, add the vehicle and driver, and print copies for both sides. Prices are hidden unless you want them.
- Steps: 1. Pick the customer. 2. Add items and transport details. 3. Print copies or download.
- FAQ: What is a delivery challan? Should a challan show prices? How many copies do I need? Can I turn a challan into an invoice?
- Related: Purchase order maker, Invoice generator for small shops, Shipping label maker.

### Purchase order maker (`/purchase-order-maker/`)
- Intent: issue a PO to a vendor.
- Keywords: purchase order template, purchase order generator pdf, free po maker, goods received note grn, purchase order format.
- Title: `Purchase Order Maker: Free PO and GRN PDF`
- Description: `Create purchase orders with SKU, units, delivery terms and approval, track received quantities and print the same sheet as a goods received note. Free.`
- H1: Purchase Order Maker
- Intro: Send vendors a clear PO with items, delivery terms and approval. Track what arrived and print a GRN from the same sheet.
- Steps: 1. Add buyer, vendor and ship-to. 2. Add items with SKU and units. 3. Set delivery terms and approver. 4. Download, then track receipts.
- FAQ: What should a purchase order include? What is a GRN? How do I track partial deliveries? Is a PO a contract?
- Related: Quotation maker, Delivery challan maker, Invoice generator for small shops.

### Shipping label maker (`/shipping-label-maker/`)
- Intent: print courier labels for parcels.
- Keywords: shipping label maker, courier label print, cod label template, 4x6 shipping label.
- Title: `Shipping Label Maker for COD Parcels`
- Description: `Print courier shipping labels with receiver details, COD amount, order barcode and sender address in 4 x 6 or A4 sheets. Batch from CSV. Free, private.`
- H1: Shipping Label Maker
- Intro: Print clear parcel labels with the COD amount and a barcode of the order number. Do a whole day's orders from one CSV.
- Steps: 1. Enter or import orders. 2. Pick label size. 3. Print.
- FAQ: What size is a shipping label? Can I print 4 labels on A4? Does the barcode work with couriers? Are my customers' addresses uploaded?
- Related: Delivery challan maker, Invoice generator for small shops, Price tag and barcode label printer.

### Bilingual business card maker (`/bilingual-business-card-maker/`)
- Intent: design an Urdu/English or Arabic/English card.
- Keywords: urdu business card maker, bilingual business card, arabic english business card, visiting card design urdu.
- Title: `Urdu and Arabic Bilingual Business Cards`
- Description: `Design a business card in Urdu and English or Arabic and English, front and back, then print 10 per A4 with crop marks or send a print-shop PDF. Free.`
- H1: Bilingual Business Card Maker
- Intro: Put English on one side and Urdu or Arabic on the other, set in proper fonts. Print at home or send a bleed-ready file to the press.
- Steps: 1. Pick a language pair and layout. 2. Type both versions. 3. Print or download.
- FAQ: Which Urdu font looks best on cards? What is the standard card size in Pakistan? What is bleed? Can I add a QR code?
- Related: Visiting card QR maker, Letterhead maker, Loyalty card maker.

### Letterhead maker (`/letterhead-maker/`)
- Intent: make a company letterhead.
- Keywords: letterhead maker, company letterhead template, letterhead design free, letterhead word file.
- Title: `Letterhead Maker: PDF and Word, Free`
- Description: `Make a company letterhead with your logo, address, phone and NTN, then download a print PDF or a Word file with header and footer set. Free to use.`
- H1: Letterhead Maker
- Intro: Build a letterhead from your business profile in one of four layouts. Download a Word file to type letters on it.
- Steps: 1. Load your profile. 2. Pick a layout and colours. 3. Download PDF or Word.
- FAQ: What should a letterhead include? Can I use it in Word? Can it be bilingual? Should I print or use it digitally?
- Related: Bilingual business card maker, Certificate maker, Visiting card QR maker.

### Certificate maker (`/certificate-maker/`)
- Intent: make a certificate.
- Keywords: certificate maker, certificate of completion template, certificate of appreciation, bulk certificate generator.
- Title: `Certificate Maker: Single or Bulk PDF`
- Description: `Make certificates of completion, appreciation or participation with logo, signatures and border, or a whole batch from a list of names. Free, in browser.`
- H1: Certificate Maker
- Intro: Type the name and course, pick a border and get a print-ready certificate. Paste a list of names to make them all at once.
- Steps: 1. Pick the type and design. 2. Fill names, dates and signers. 3. Download or print.
- FAQ: What goes on a certificate of completion? How do I make 50 certificates at once? What paper should I print on? Can I add a QR code?
- Related: Letterhead maker, Gift voucher maker, Bilingual business card maker.

### Loyalty card maker (`/loyalty-card-maker/`)
- Intent: make a stamp loyalty card.
- Keywords: loyalty card maker, stamp card template, coffee loyalty card, punch card printable.
- Title: `Loyalty Stamp Card Maker, Printable`
- Description: `Make a printable loyalty stamp card with your logo, reward and 5 to 20 stamp spaces, then print 10 on an A4 sheet with crop marks. Free, in your browser.`
- H1: Loyalty Card Maker
- Intro: Reward regulars with a "buy 9, get 1 free" card. Choose the stamps and reward and print a sheet.
- Steps: 1. Set stamps and reward. 2. Add logo and colours. 3. Print.
- FAQ: How many stamps should a loyalty card have? What card size should I use? Can I number the cards? Do paper cards still work?
- Related: Gift voucher maker, Visiting card QR maker, Bilingual business card maker.

### Price tag and barcode label printer (`/price-tag-and-barcode-label-printer/`)
- Intent: print price tags with barcodes.
- Keywords: price tag maker, barcode label printer, ean 13 barcode generator, shelf label template.
- Title: `Price Tag and Barcode Label Printer`
- Description: `Print price tags and barcode labels with Code 128, EAN-13 or QR on A4 label sheets or roll labels, with alignment calibration. Free, in your browser.`
- H1: Price Tag and Barcode Label Printer
- Intro: Print shelf tags and product labels with working barcodes. Calibrate once so labels line up on your sheets.
- Steps: 1. Add or import items. 2. Pick the label sheet and barcode. 3. Test print and print.
- FAQ: Which barcode type should I use? How is the EAN-13 check digit worked out? Why are my labels misaligned? Can I show an old price?
- Related: Shop price list and menu maker, Shipping label maker, Invoice generator for small shops.

### Shop hours sign maker (`/shop-hours-sign-maker/`)
- Intent: make an opening hours sign.
- Keywords: opening hours sign, shop timing board, business hours sign printable, jummah break sign.
- Title: `Shop Hours Sign Maker, Printable Free`
- Description: `Make a printable opening hours sign with daily times, Jummah or lunch breaks and closed days in English, Urdu or both. Print A4 or A3. Free to use.`
- H1: Shop Hours Sign Maker
- Intro: Set your days and times and print a clear sign for the door. Add a Friday prayer break or Ramadan timings.
- Steps: 1. Set days and times. 2. Pick language and style. 3. Print.
- FAQ: How do I show a Jummah break? Can I make a Ramadan timing sign? Can the sign be in Urdu? What size should a door sign be?
- Related: Shop price list and menu maker, Salon price list maker, Loyalty card maker.

### Salon price list maker (`/salon-price-list-maker/`)
- Intent: make a salon rate list.
- Keywords: salon price list template, parlour rate list, barber price list, beauty salon menu.
- Title: `Salon and Parlour Price List Maker`
- Description: `Make a salon or parlour price list with services by category, price ranges, packages and Urdu names, then print a poster or save a PNG. Free to use.`
- H1: Salon Price List Maker
- Intro: List your services and prices in a clean poster for the wall. Add bridal packages and "from" prices.
- Steps: 1. Pick ladies or gents template. 2. Add services and prices. 3. Print or download.
- FAQ: How should I show price ranges? Can I add packages? What poster size works? Can I post it on Instagram?
- Related: Shop price list and menu maker, Gift voucher maker, Loyalty card maker.

### Tailor measurement card (`/tailor-measurement-card/`)
- Intent: record and print tailoring measurements.
- Keywords: tailor measurement card, shalwar kameez measurement form, sewing measurement chart, tailor order slip.
- Title: `Tailor Measurement Card, Printable Slip`
- Description: `Record shalwar kameez, suit or kurta measurements in inches or cm with design notes, delivery date and advance, then print customer and shop copies. Free.`
- H1: Tailor Measurement Card
- Intro: Note every measurement with a diagram and print a card for the customer and the shop. Save regular customers for next time.
- Steps: 1. Pick the garment. 2. Enter measurements and notes. 3. Print or save.
- FAQ: Which measurements does a shalwar kameez need? Inches or cm? Can I print blank cards? Where are saved measurements kept?
- Related: Bakery order form maker, Receipt generator, Visiting card QR maker.

### Bakery order form maker (`/bakery-order-form-maker/`)
- Intent: take custom cake orders on paper.
- Keywords: cake order form, bakery order form template, custom cake order slip, mithai order form.
- Title: `Bakery and Cake Order Form Maker`
- Description: `Take custom cake and sweets orders with flavour, weight, message, pickup time, advance and balance, then print a slip with a tear-off customer copy. Free.`
- H1: Bakery Order Form Maker
- Intro: Write down a cake order properly and give the customer their copy. The balance is worked out for you.
- Steps: 1. Enter customer and pickup time. 2. Add cake details and price. 3. Print the slip.
- FAQ: What should a cake order form include? Can I print blank order pads? How much advance should I take? Can I list today's orders?
- Related: Receipt generator, Tailor measurement card, Gift voucher maker.

### Invoice generator for small shops (`/invoice-generator-for-small-shops/`)
- Intent: make an invoice quickly with no sign-up.
- Keywords: invoice generator, free invoice maker, invoice generator pakistan, pdf invoice maker no sign up, gst invoice generator.
- Title: `Invoice Generator for Small Shops, Free PDF`
- Description: `Create invoices with tax, discounts, logo, NTN and amount in words in English or Urdu, then download a PDF. No sign-up and nothing leaves your browser.`
- H1: Invoice Generator for Small Shops
- Intro: Make a clean invoice with your logo, tax and payment terms in minutes. Everything is saved on your device, not ours.
- Steps: 1. Set up your business profile. 2. Add the customer and items. 3. Choose terms and template. 4. Download or print.
- FAQ: What must an invoice include? How do I number invoices? Can I add NTN and STRN? Can I write the invoice in Urdu? Where is my data saved?
- Related: Quotation maker, Receipt generator, Purchase order maker.

### Visiting card QR maker (`/visiting-card-qr-maker/`)
- Intent: a visiting card with a WhatsApp QR.
- Keywords: visiting card with qr code, whatsapp qr business card, vcard qr code card.
- Title: `Visiting Card With WhatsApp QR Code`
- Description: `Make a visiting card with a QR that opens a WhatsApp chat, saves your contact or opens your shop on the map. Print 10 per A4 or save a PNG. Free to use.`
- H1: Visiting Card QR Maker
- Intro: Add a QR to your card so customers can message you on WhatsApp with one scan. The QR is checked before you print.
- Steps: 1. Pick what the QR opens. 2. Fill your details. 3. Print or download.
- FAQ: How do I make a WhatsApp QR? What is a vCard QR? Will a logo stop the QR from scanning? What size should the QR be?
- Related: Bilingual business card maker, Letterhead maker, Loyalty card maker.

### Gift voucher maker (`/gift-voucher-maker/`)
- Intent: make printable gift vouchers.
- Keywords: gift voucher template, gift card maker printable, voucher maker free, gift certificate template.
- Title: `Gift Voucher Maker With Codes, Printable`
- Description: `Make printable gift vouchers with value, expiry date and unique codes, print 3 per A4, and keep a register to tick off redeemed vouchers. Free, in browser.`
- H1: Gift Voucher Maker
- Intro: Sell or give vouchers with a value and a unique code. A simple register shows which ones have been used.
- Steps: 1. Set value, expiry and design. 2. Generate codes. 3. Print and keep the register.
- FAQ: How do I stop voucher fraud? Should vouchers expire? Can I make vouchers for a service? Where is the register saved?
- Related: Loyalty card maker, Certificate maker, Receipt generator.

### Site pages

| Page | Title | Description |
|---|---|---|
| Home | `Business Document Maker: Invoices, Quotes, Labels` | `Make quotations, invoices, receipts, purchase orders, challans, labels and cards in English or Urdu. 18 free tools, no sign-up, nothing uploaded.` |
| About | `About Business Document Maker` | `Who builds Business Document Maker, why your invoices and customer lists stay in your own browser, and how to get in touch with ideas or problems.` |
| Contact | `Contact Business Document Maker` | `Email the person behind Business Document Maker about a bug, a document you need or a privacy question. No form, just email and profile links.` |
| Privacy | `Privacy Policy - Business Document Maker` | `How your business profile, customers, items and saved documents stay in your browser, what analytics we use with consent, and how to clear everything.` |
| Cookies | `Cookies and Storage - Business Document Maker` | `Every cookie, localStorage key and IndexedDB store the site uses, including drafts, history and saved clients, with purpose, duration and how to clear.` |
| Sponsors | `Sponsor Business Document Maker` | `Show your brand beside free invoice, quotation and label tools used by shops, contractors and suppliers. See the slots, rules and how to get in touch.` |

### Blog post outlines

**1. `/blog/quotation-to-invoice-for-contractors/`**
- Angle: an electrician or solar installer who loses jobs to slow, messy quotes; from first quote to paid invoice without retyping.
- Sections: what a client looks for in a quote; validity dates when material prices move; payment schedules (advance, stages, handover); converting the accepted quote to an invoice; receipt for the advance; common mistakes (no validity date, tax added on the wrong line, totals in words missing); FAQ.
- Links to: Quotation maker, Invoice generator for small shops, Receipt generator; sister: shopcalc for margin maths.
- Verify first: what tax registration details registered sellers in Pakistan must show, from current FBR publications, with the date checked; build the worked example in the tool and screenshot it.

**2. `/blog/print-receipts-on-80mm-thermal-printer/`**
- Angle: a small shop owner with a cheap USB thermal printer who gets cut-off or tiny receipts from the browser.
- Sections: 58 mm versus 80 mm paper; browser print settings (margins none, scale 100, paper size); the 80 mm layout in Receipt generator; testing alignment; common mistakes (A4 scaling down, wrong driver paper size, logos too dark); FAQ.
- Links to: Receipt generator, Invoice generator for small shops, Bakery order form maker; sister: pdfweave for saving to PDF.
- Verify first: test on at least two real thermal printers and two browsers, photograph results, and note driver settings exactly.

## 9. Quality bar: not vibe coded

**Writing.**

- No em or en dashes: the current `site.config.ts` h1 values (for example the quotation H1, which puts an en dash before "Free Quote Template to PDF"), the coming-soon descriptions and the `app/page.tsx` steps and FAQ text contain them and must be rewritten.
- No banned phrases; no "professional-grade", "robust", "seamless".
- No claims that a document is "legally valid" or "FBR compliant" unless the specific rule is cited from a dated source. Say "includes the fields you add; check your obligations".
- Examples use believable local details with clearly fictional businesses: an electrician in Gujranwala, a cement dealer in Lahore, a home clothing brand shipping COD to Multan, a bakery in Hyderabad.
- No fake testimonials, "used by 10,000 shops" lines or star ratings.

**Design.**

- No gradient hero, no stock photos of handshakes, no emoji icons, no lorem ipsum.
- Document templates look like real printed paperwork: aligned columns, tabular numerals, right-aligned amounts, the double rule on totals.
- 8 px spacing scale (8, 16, 24, 32, 48) with 4 px inside table cells.
- Every tool opens with a filled, realistic example and a clear "Clear example" control.

**Code.**

- TypeScript strict. The document maths stays pure in `lib/receiptdesk/doc.ts` with tests; add tests for every new pure function: EAN-13 check digit, Code 128 encoding, imposition grids, time range parsing for shop hours, inch and cm conversion, voucher code alphabet, Urdu amount in words.
- One shared imposition helper for cards, vouchers and labels; one shared price list layout for shop and salon lists.
- Remove the duplicate `Tool.tsx` wrappers if they only re-export the same component, or document why each exists.
- No dead code or commented-out blocks; `scripts/check-bundle.mjs` and `scripts/check-dashes.mjs` pass.

**Accuracy.**

- Amount in words: test cases including 0, 1, 100,000 (one lakh), 10,000,000 (one crore), 1,25,50,000.75, and negatives for credit notes.
- Tax rates, tax ID formats, payment methods per country and label sheet dimensions live in `lib/data/` with a source and a `lastChecked` date shown on the page where used.

## 10. Definition of done

- [ ] The four finished tools keep every feature in section 3 and gain their listed upgrades, starting with Urdu and Arabic text in PDFs.
- [ ] All 14 coming-soon tools built to spec and set to `ready: true` one at a time, sharing the Business Profile, clients and items.
- [ ] Unit tests for document maths, amount in words (English and Urdu), barcodes, imposition and other pure functions pass.
- [ ] English plus `es`, `pt`, `fr`, `de`, `ru`, `ar`, `ur`, `hi`, `id`, `zh`; missing keys fail CI; document labels translatable separately from UI.
- [ ] RTL split layout checked in `ar` and `ur`, with numbers and codes kept LTR.
- [ ] Titles and descriptions from section 8 in place; all dashes removed from `site.config.ts` and page text.
- [ ] Sitemaps per locale with hreflang and `x-default`; coming-soon tools `noindex`.
- [ ] JSON-LD validates; OG image per tool.
- [ ] Playfair Display and IBM Plex Sans in `layout.tsx`; tokens from section 5 replace the purple scaffold colours in `bills.css`; `site.theme.accent` is `#1E3A8A`.
- [ ] Split layout and ledger rule built; logo files in `public/brand/`.
- [ ] Keyboard and screen reader pass on Invoice, Receipt and Shipping label; live totals announced.
- [ ] Real print tests: A4, A5 and 80 mm thermal; label sheet alignment.
- [ ] Bundle check under 150 KB gzip per route; Lighthouse 95+ on home and the finished tools.
- [ ] Privacy and cookie policies list every `dockit:`, `make-bills:` and `invoice-and-billing:` key and the `make_bills_v1` IndexedDB store; terms, disclaimer, about, contact and sponsors pages live; sponsor list beside every tool.
- [ ] Two blog posts from section 8 published after their checks.
- [ ] Headers in `netlify.toml`; deployed to https://toolvanta-dockit.netlify.app and verified in Search Console and Bing.
