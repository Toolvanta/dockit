import { pageMetadata, type Faq } from "#shared/seo";
import { ToolPage, type Step } from "#shared/ui";
import { site } from "../../site.config";
import { Tool } from "./Tool";

const SLUG = "invoice-generator-for-small-shops";
export const metadata = pageMetadata(site, SLUG);

const STEPS: Step[] = [
  {
    title: "Save your business profile and logo once",
    text: "Open Business Profile to enter your company name, NTN/STRN, bank IBAN, and logo so future invoices fill in automatically.",
  },
  {
    title: "Set invoice number, currency, and payment terms",
    text: "Pick Net 7, Net 15, Net 30, or Due on receipt to auto-calculate the due date and assign sequential INV numbers.",
  },
  {
    title: "Add line items, discounts, tax rates, and optional QR code",
    text: "Enter quantities, unit prices, per-line discounts and tax % plus an optional Raast/payment link QR code.",
  },
  {
    title: "Download vector PDF, save to local history, or export JSON",
    text: "Click Download PDF for a selectable-text A4/Letter PDF, print directly, or save to local browser history with status tracking.",
  },
];

const FAQS: Faq[] = [
  {
    q: "How do I make an invoice for free?",
    a: "Fill in your business and client details, add your products or services, review live totals with tax and amount in words, and click Download PDF or Print Preview. No account or credit card is needed.",
  },
  {
    q: "What must an invoice include in Pakistan?",
    a: "Standard business and FBR-compliant invoices in Pakistan show your legal business name, address, NTN (and STRN if GST-registered), sequential invoice number, issue date, buyer name/address, itemised quantity/rate/tax, and grand total in PKR figures and words.",
  },
  {
    q: "How do I add GST or sales tax to an invoice?",
    a: "Type the tax percentage (such as 18 for standard goods GST or 15/16 for provincial services) in the Tax % column of each line item. The invoice automatically displays a grouped tax summary by rate above the grand total.",
  },
  {
    q: "Can I save and edit my invoices later?",
    a: "Yes. Every edit autosaves immediately in your browser, and clicking Save to History stores searchable copies locally (via IndexedDB/localStorage) so you can update Draft/Sent/Paid status, duplicate numbers, or export JSON backups anytime.",
  },
  {
    q: "Is my invoice data uploaded anywhere?",
    a: "No. Everything—your logo, client list, pricing, QR generation, and PDF rendering—runs 100% locally inside your browser tab without touching any external server.",
  },
];

const ABOUT = (
  <>
    <h2>Invoice Anatomy, Tax Lines &amp; Local Privacy Architecture</h2>
    <p>
      Clear invoices get freelancers and small businesses paid faster and prevent accounting disputes. Rather than manually wrestling with spreadsheet borders or uploading sensitive customer lists and pricing to online SaaS servers, this generator builds clean, selectable-text PDF documents right inside your browser.
    </p>

    <h3>Essential Sections of a Complete Invoice</h3>
    <ul>
      <li><strong>Header &amp; Numbering:</strong> Sequential IDs (for example <code>INV-0001</code> → <code>INV-0002</code>) alongside issue date and payment-term due date prevent duplicate billing.</li>
      <li><strong>Party &amp; Tax Identifiers:</strong> Store your NTN, STRN, IBAN/Raast instructions, logo, and signature once in Business Profile for reuse across all billing tools.</li>
      <li><strong>Per-Line Calculations &amp; Tax Summary:</strong> Each line calculates <code>qty × rate</code>, applies line discount first, adds tax % rounded to 2 decimals, and rolls up distinct rates into a clean tax summary plus optional document-level discount and amount in words.</li>
    </ul>

    <h3>Payment Terms, Receipts &amp; Connected Workflows</h3>
    <p>
      Calculating billable hours or GST rates elsewhere? Import tax lines directly from <a href="https://shop-split.netlify.app/sales-tax-gst/">Sales Tax &amp; GST Calculator</a>, convert contractor time logs from <a href="https://time-desk.netlify.app/hours-to-invoice/">Hours to Invoice</a>, or issue formal <a href="/receipt-generator/">Payment Receipts</a> and <a href="/">Quotations</a> using your shared business profile and history register.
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
