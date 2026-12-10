import { pageMetadata, type Faq } from "#shared/seo";
import { ToolPage, type Step } from "#shared/ui";
import { site } from "../site.config";
import { Tool } from "./Tool";

const SLUG = "";
export const metadata = pageMetadata(site, SLUG);

const STEPS: Step[] = [
  {
    title: "Add seller profile and prospective client details",
    text: "Load your saved Business Profile or pick a client from Clients & Items, then enter a sequential quote number (QUO-0001).",
  },
  {
    title: "Set quote issue date and validity window",
    text: "Select Valid 15 days or Valid 30 days—expired quotes automatically flag a warning banner when opened past the valid-until date.",
  },
  {
    title: "Enter itemized deliverables, discounts, and taxes",
    text: "Add item descriptions, quantities, rates, discounts, tax %, and scope/warranty/payment schedule terms in the Notes field.",
  },
  {
    title: "Export PDF or Convert to Invoice in one click",
    text: "Download a PDF with customer acceptance signature line, or click Convert to Invoice once the client approves to carry all items into INV-XXXX.",
  },
];

const FAQS: Faq[] = [
  {
    q: "What is the difference between a quotation and an invoice?",
    a: "A quotation is a formal pre-sale offer showing estimated or fixed prices before work begins. An invoice is a legally binding payment request issued after goods are delivered or agreed milestones are completed.",
  },
  {
    q: "What should a quotation include?",
    a: "Every clear quotation includes quote number, issue date, valid-until expiration date, seller and client contact details, itemized scope/quantities/pricing, tax breakdown, grand total in words, delivery timeline, and customer acceptance signature space.",
  },
  {
    q: "How long should a quotation be valid?",
    a: "Most service quotes remain valid for 15 to 30 days. Shorter validity windows (7–15 days) protect businesses when raw material costs or USD/PKR exchange rates fluctuate rapidly.",
  },
  {
    q: "How do I convert a quotation into an invoice?",
    a: "Click Convert to Invoice inside this tool. It copies every line item, discount, tax rate, currency, and client block verbatim into a new sequential invoice draft without re-typing.",
  },
  {
    q: "Is a quotation legally binding?",
    a: "Once a buyer formally accepts a valid quotation in writing (or signs the acceptance block) before expiration, it commonly forms the commercial price agreement unless explicitly marked as a non-binding rough estimate.",
  },
];

const ABOUT = (
  <>
    <h2>Writing Clear Quotations &amp; Converting Approved Estimates</h2>
    <p>
      Winning client work depends on transparent scope and clean presentation. A structured quotation locks down deliverables, tax assumptions, payment schedule milestones (for example 50% advance / 50% on delivery), and an explicit expiration date so old pricing does not linger months later.
    </p>

    <h3>Quotation Workflow: From Estimate to Settled Invoice</h3>
    <ol>
      <li><strong>Draft &amp; Share PDF:</strong> Configure Classic, Modern, or Compact layout, include validity terms and warranty notes, and export a clean PDF with a Customer Acceptance signature line.</li>
      <li><strong>Track Outcome in Local History:</strong> Mark quotes as Sent, Accepted, or Rejected right in browser history.</li>
      <li><strong>Convert to Invoice:</strong> On approval, click Convert to Invoice to generate the next sequential <code>INV-</code> draft keeping all line discounts and taxes identical.</li>
    </ol>

    <h3>Protect Against Expired Pricing</h3>
    <p>
      Whenever a quotation&apos;s Valid Until date is earlier than today, the editor highlights an expiry banner so you can refresh vendor rates before re-issuing. For downstream fulfillment, pair approved quotes with <a href="/purchase-order-maker/">Purchase Orders</a> and final <a href="/invoice-generator-for-small-shops/">Invoices</a>.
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
