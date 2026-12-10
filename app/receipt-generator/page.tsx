import { pageMetadata, type Faq } from "#shared/seo";
import { ToolPage, type Step } from "#shared/ui";
import { site } from "../../site.config";
import { Tool } from "./Tool";

const SLUG = "receipt-generator";
export const metadata = pageMetadata(site, SLUG);

const STEPS: Step[] = [
  {
    title: "Choose itemized or simple 'amount received for' mode",
    text: "Use Simple Receipt Mode (or Load Rent Receipt Preset) for single-sum payments like rent, school fees, or donations without item tables.",
  },
  {
    title: "Select payment method and add transaction reference",
    text: "Pick Cash, Bank Transfer, Cheque, JazzCash/Easypaisa, or Card and enter the TID, cheque number, or linked invoice ID.",
  },
  {
    title: "Pick A4, A5 slip, or 80mm thermal paper format",
    text: "Preview and print standard A4/A5 receipts or compact 80mm thermal shop slips directly from your browser.",
  },
  {
    title: "Export PDF or generate batch CSV receipts",
    text: "Download a single PDF receipt with amount in words, or open Batch CSV → ZIP to produce monthly rent or tuition receipts at once.",
  },
];

const FAQS: Faq[] = [
  {
    q: "What should a payment receipt include?",
    a: "A valid payment receipt records the receipt number, payment date, payer and receiver names, amount received in figures and words, payment method (cash, bank transfer, cheque, mobile wallet), transaction reference, and balance remaining or change due.",
  },
  {
    q: "How do I write a rent receipt?",
    a: "Click Load Rent Receipt Preset, enter landlord and tenant details, specify the rental month and property unit in notes, enter the monthly rent received, select the payment method, and download or print the receipt.",
  },
  {
    q: "Can I make a receipt for a cash payment?",
    a: "Yes. Choose Cash under Payment Method and add an optional handwritten counter-signature or authorized signature image from Business Profile.",
  },
  {
    q: "How do I print a small thermal receipt?",
    a: "Select 80mm Thermal from the top Paper Format dropdown to switch both preview and PDF/print margins into a narrow counter-slip layout suitable for POS thermal printers.",
  },
  {
    q: "Is a handwritten receipt valid?",
    a: "A signed digital or handwritten receipt containing payer/payee names, date, amount in figures and words, and payment purpose is valid evidence of settlement for accounting, rental, and tax records.",
  },
];

const ABOUT = (
  <>
    <h2>Payment Receipts, Rent Slips &amp; Thermal Print Formats</h2>
    <p>
      Issuing an immediate, well-structured receipt protects both payer and payee after cash, bank, or mobile wallet transfers. Unlike full invoices that ask for future payment, receipts confirm funds already received and tie settlements back to an underlying invoice number or monthly rental period.
    </p>

    <h3>Rent Receipts &amp; Monthly Fee Batches</h3>
    <p>
      Landlords, academies, and property managers often prepare dozens of nearly identical monthly receipts. Use the one-click Rent Receipt Preset for individual tenants, or open <strong>Batch CSV → ZIP</strong> to turn a spreadsheet of tenant or student names, descriptions, amounts, and methods into individual PDF files bundled inside one downloadable ZIP archive.
    </p>

    <h3>Overpayments, Advances &amp; A5/80mm Slips</h3>
    <p>
      When cash paid exceeds an itemized bill, the summary clearly separates <strong>Change / Advance</strong> instead of showing a confusing negative balance. Need to issue the initial billing demand first? Switch seamlessly to our <a href="/invoice-generator-for-small-shops/">Invoice Generator</a>.
    </p>
  </>
);

export default function Page() {
  return (
    <ToolPage site={site} slug={SLUG} steps={STEPS} faqs={FAQS} about={ABOUT}>
      <Tool />
    </ToolPage>
  );
}
