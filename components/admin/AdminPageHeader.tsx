import Link from "next/link";
import { PlusIcon, ArrowLeftIcon } from "@/components/ui/Icons";
import { ReactNode } from "react";

interface AdminPageHeaderProps {
    title: ReactNode;
    subtitle: ReactNode;
    newLabel?: string;
    newHref?: string;
    backHref?: string;
}

export default function AdminPageHeader({ title, subtitle, newLabel, newHref, backHref }: AdminPageHeaderProps) {
    return (
        <div className="flex items-center justify-between mb-8">
            <div>
                <h1
                    className="font-display text-3xl md:text-4xl font-bold mb-1"
                    style={{ fontFamily: "'Syne', sans-serif", letterSpacing: "-0.02em" }}
                >
                    {title}
                </h1>
                <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "14px" }}>
                    {subtitle}
                </p>
            </div>
            {newHref && newLabel && (
                <Link href={newHref} className="btn-primary">
                    <PlusIcon className="w-4 h-4" />
                    {newLabel}
                </Link>
            )}
            {backHref && (
                <Link
                    href={backHref}
                    className="btn-ghost"
                    style={{ padding: "8px 18px", fontSize: "13px", borderRadius: "12px" }}
                >
                    <ArrowLeftIcon className="w-4 h-4" />
                    Back
                </Link>
            )}
        </div>
    );
}
