"use client";
import dynamic from "next/dynamic";

const SoftAurora = dynamic(() => import("@/components/animations/SoftAurora"), { ssr: false });

export default function SoftAuroraWrapper(props: any) {
    return <SoftAurora {...props} />;
}
