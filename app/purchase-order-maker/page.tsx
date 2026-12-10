import { pageMetadata, type Faq } from "#shared/seo";
import { ToolPage, type Step } from "#shared/ui";
import { site } from "../../site.config";
import { Tool } from "./Tool";

const SLUG = "purchase-order-maker";
export const metadata = pageMetadata(site, SLUG);

const STEPS: Step[] = [
  {
    title: "Enter buyer, vendor, and Ship-To warehouse address",
    text: "Fill buyer and vendor details (or load from Clients & Items), add a separate Ship-To address, and set Requested By and Approved By names.",
  },
  {
    title: "Add SKU codes, units of measure, quantities, and rates",
    text: "Enter part numbers, units (pcs, kg, boxes), unit cost, supplier discounts, and applicable tax % for each ordered item.",
  },
  {
    title: "Track received quantities and partial deliveries",
    text: "Update the Received Qty column as shipments arrive to switch PO status automatically between Draft, Partial, and Closed.",
  },
  {
    title: "Download Purchase Order PDF or switch to GRN Mode",
    text: "Export the authorized PO as PDF for your vendor, or click GRN Mode to print a Goods Received Note inspection slip.",
  },
];

const FAQS: Faq[] = [
  {
    q: "What is a purchase order?",
    a: "A Purchase Order (PO) is a formal commercial document sent by a buyer to a supplier confirming exact item SKUs, quantities, agreed unit prices, delivery location, and payment terms before fulfillment.",
  },
  {
    q: "What is the difference between a PO and an invoice?",
    a: "The buyer creates a Purchase Order to authorize a purchase before delivery; the vendor issues an Invoice afterward to request payment. Matching PO, Goods Received Note (GRN), and Invoice prevents overbilling (3-way matching).",
  },
  {
    q: "What fields should a purchase order include?",
    a: "Include PO number, order date, expected delivery date, buyer/vendor addresses, separate Ship-To address, delivery and payment terms, SKU/part codes, units of measure, unit prices, tax summary, total in words, and approval signature.",
  },
  {
    q: "How do I track partial deliveries?",
    a: "Enter deliveries in the Received Qty field on each line. The preview shows Draft (0 received), Partial (some items open), or Closed (all quantities fulfilled), and warns if received exceeds ordered.",
  },
  {
    q: "Who approves a purchase order?",
    a: "Typically a department manager or requester creates the PO and a finance or procurement head signs Approved By before sending the PO PDF to the supplier.",
  },
];

const ABOUT = (
  <>
    <h2>Procurement Workflow: Purchase Order → GRN → Vendor Invoice</h2>
    <p>
      Businesses control inventory and avoid unexpected supplier charges through <strong>3-way matching</strong>: issuing an approved Purchase Order before ordering, recording actual deliveries on a Goods Received Note (GRN), and paying only after the vendor invoice matches ordered prices and received counts.
    </p>

    <h3>Tracking Partial Deliveries &amp; Over-Shipments</h3>
    <p>
      Each PO line captures SKU/part number, unit of measure, ordered quantity, and received quantity. Whenever received stock falls short of ordered totals, the document automatically displays <strong>Partial</strong> status; if a warehouse enters more units than ordered, an inline warning highlights the over-receipt before payment approval.
    </p>

    <h3>Goods Received Note &amp; Connected Tools</h3>
    <p>
      Click <strong>GRN Mode</strong> before printing to turn the preview into a receiving inspection slip for warehouse staff. When vendor bills arrive, reconcile tax slabs using <a href="https://shop-split.netlify.app/sales-tax-gst/">Sales Tax &amp; GST Calculator</a> or store finalized records in <a href="/invoice-generator-for-small-shops/">Invoice Generator</a>.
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
