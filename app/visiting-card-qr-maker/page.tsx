import { pageMetadata } from "#shared/seo";
import { ToolPage } from "#shared/ui";
import { site } from "../../site.config";

const SLUG = "visiting-card-qr-maker";
export const metadata = pageMetadata(site, SLUG);

export default function Page() {
  return (
    <ToolPage site={site} slug={SLUG}>
      <p className="tk-muted">
        Coming soon. Build this tool in app/visiting-card-qr-maker/page.tsx, then set ready: true for it in site.config.ts.
      </p>
    </ToolPage>
  );
}
