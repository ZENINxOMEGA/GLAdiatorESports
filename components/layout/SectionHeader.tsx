import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/Icons";

export default function SectionHeader({
  title,
  description,
  back,
}: {
  title: string;
  description?: string;
  back?: string;
}) {
  return (
    <header className="page-head">
      {back && (
        <Link className="jump back" href={"/" + back.toLowerCase()}>
          <ArrowRightIcon /> All {back}
        </Link>
      )}
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </header>
  );
}
