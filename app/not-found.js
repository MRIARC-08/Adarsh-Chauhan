import Link from "next/link";
import { PageHeader } from "../components/ui/PageHeader";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="pb-32">
      <PageHeader label="404" lines={["This page", "is not here."]} intro="The link may be old, or the page has moved." />
      <div className="mx-auto max-w-6xl px-6">
        <Link href="/" className="rounded-full bg-paper px-6 py-3 text-sm font-medium text-ink">
          Back home
        </Link>
      </div>
    </div>
  );
}
