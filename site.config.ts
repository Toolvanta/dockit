import type { SiteConfig } from "#shared/seo";

// Project #7 · PDF & Documents · local: http://localhost:4192
// Set ready: true on a tool once it is built; only ready tools go in the menu and sitemap.
export const site: SiteConfig = {
  name: "Business Document Maker",
  tagline: "Free Business Document Maker tools that run in your browser",
  description: "Business Document Maker for shops, contractors and small companies: Quotation maker for contractors, Shop price list and menu maker, Receipt generator, Delivery challan maker, Purchase order maker, Shipping label maker, Bilingual business card maker, Letterhead maker, Certificate maker, Loyalty card maker, Price tag and barcode label printer, Shop hours sign maker, Salon price list maker, Tailor measurement card, Bakery order form maker, Invoice generator for small shops, Visiting card QR maker, Gift voucher maker. Free tools that run in your browser — your files never leave your device.",
  url: "https://toolvanta-dockit.netlify.app",
  theme: { accent: "#a57bea" },
  tools: [
    {
      slug: "",
      name: "Quotation maker for contractors",
      h1: "Quotation Maker for Contractors – Free Quote Template to PDF",
      description:
        "Make a professional itemized quotation with tax, validity date and terms, then download a PDF or convert it to an invoice. Runs in your browser.",
      intro:
        "Draft itemized client estimates with validity terms, customer acceptance signature line, expiry warnings, and one-click Convert to Invoice.",
      keywords: ["quotation format","quotation maker pdf","free estimate generator","convert quotation to invoice"],
      related: ["invoice-generator-for-small-shops","purchase-order-maker","receipt-generator"],
      lastModified: "2026-12-03",
      ready: true,
    },
    { slug: "shop-price-list-and-menu-maker", name: "Shop price list and menu maker", description: "Shop price list and menu maker — Printable. Free, private and works in your browser; nothing is uploaded." },
    {
      slug: "receipt-generator",
      name: "Receipt generator",
      h1: "Receipt Generator – Free Payment, Rent & Cash Receipt PDF",
      description:
        "Create payment, rent, donation or cash receipts with amount in words, payment method and reference, then print or download a PDF. Runs in your browser.",
      intro:
        "Issue full-page or compact A5 / 80mm thermal receipts with simple amount-received-for mode, rent receipt preset, transaction references, and batch ZIP export.",
      keywords: ["receipt maker","payment receipt generator","rent receipt template pakistan","thermal 80mm receipt maker"],
      related: ["invoice-generator-for-small-shops","","purchase-order-maker"],
      lastModified: "2026-12-03",
      ready: true,
    },
    { slug: "delivery-challan-maker", name: "Delivery challan maker", description: "Delivery challan maker — For shops and suppliers. Free, private and works in your browser; nothing is uploaded." },
    {
      slug: "purchase-order-maker",
      name: "Purchase order maker",
      h1: "Purchase Order Maker – Free PO Template PDF",
      description:
        "Create purchase orders with items, SKU, delivery and payment terms, then print or download a PDF and track received quantities. Runs in your browser.",
      intro:
        "Generate vendor purchase orders with Ship-To addresses, SKU/part codes, approver blocks, received-quantity status tracking, and Goods Received Note (GRN) print mode.",
      keywords: ["purchase order template","purchase order generator pdf","free po maker","goods received note grn"],
      related: ["","invoice-generator-for-small-shops","receipt-generator"],
      lastModified: "2026-12-03",
      ready: true,
    },
    { slug: "shipping-label-maker", name: "Shipping label maker", description: "Shipping label maker — Print courier labels. Free, private and works in your browser; nothing is uploaded." },
    { slug: "bilingual-business-card-maker", name: "Bilingual business card maker", description: "Bilingual business card maker — Urdu/English or Arabic/English. Free, private and works in your browser; nothing is uploaded." },
    { slug: "letterhead-maker", name: "Letterhead maker", description: "Letterhead maker — Simple company letterheads. Free, private and works in your browser; nothing is uploaded." },
    { slug: "certificate-maker", name: "Certificate maker", description: "Certificate maker — Awards and courses. Free, private and works in your browser; nothing is uploaded." },
    { slug: "loyalty-card-maker", name: "Loyalty card maker", description: "Loyalty card maker — Stamp cards. Free, private and works in your browser; nothing is uploaded." },
    { slug: "price-tag-and-barcode-label-printer", name: "Price tag and barcode label printer", description: "Price tag and barcode label printer — Shop labels. Free, private and works in your browser; nothing is uploaded." },
    { slug: "shop-hours-sign-maker", name: "Shop hours sign maker", description: "Shop hours sign maker — Printable sign. Free, private and works in your browser; nothing is uploaded." },
    { slug: "salon-price-list-maker", name: "Salon price list maker", description: "Salon price list maker — Printable. Free, private and works in your browser; nothing is uploaded." },
    { slug: "tailor-measurement-card", name: "Tailor measurement card", description: "Tailor measurement card — Printable. Free, private and works in your browser; nothing is uploaded." },
    { slug: "bakery-order-form-maker", name: "Bakery order form maker", description: "Bakery order form maker — Custom orders. Free, private and works in your browser; nothing is uploaded." },
    {
      slug: "invoice-generator-for-small-shops",
      name: "Invoice generator for small shops",
      h1: "Invoice Generator for Small Shops – Free PDF, No Sign-up",
      description:
        "Create professional invoices with tax, discounts, logo and amount in words in English or Urdu, then download a PDF. No sign-up, nothing leaves your browser.",
      intro:
        "Autosaved invoices with NTN/STRN business profiles, payment terms, QR codes, Urdu/English labels, local history, and selectable-text A4/Letter PDF export.",
      keywords: ["invoice generator","free invoice maker","invoice generator pakistan","pdf invoice maker no sign up","gst invoice generator"],
      related: ["","receipt-generator","purchase-order-maker"],
      lastModified: "2026-12-03",
      ready: true,
    },
    { slug: "visiting-card-qr-maker", name: "Visiting card QR maker", description: "Visiting card QR maker — Card with WhatsApp QR. Free, private and works in your browser; nothing is uploaded." },
    { slug: "gift-voucher-maker", name: "Gift voucher maker", description: "Gift voucher maker — Printable vouchers. Free, private and works in your browser; nothing is uploaded." },
  ],
  navGroups: [
    {
      "label": "Sales documents",
      "slugs": [
        "",
        "invoice-generator-for-small-shops",
        "receipt-generator",
        "purchase-order-maker",
        "delivery-challan-maker",
        "shipping-label-maker",
        "gift-voucher-maker",
        "bakery-order-form-maker"
      ]
    },
    {
      "label": "Price lists & labels",
      "slugs": [
        "shop-price-list-and-menu-maker",
        "salon-price-list-maker",
        "price-tag-and-barcode-label-printer",
        "shop-hours-sign-maker",
        "tailor-measurement-card"
      ]
    },
    {
      "label": "Branding & cards",
      "slugs": [
        "bilingual-business-card-maker",
        "visiting-card-qr-maker",
        "letterhead-maker",
        "certificate-maker",
        "loyalty-card-maker"
      ]
    }
  ],
};
