"use client";

import dynamic from "next/dynamic";

const GhanaMap = dynamic(() => import("./GhanaMap"), { ssr: false });

interface GhanaMapClientProps {
  label?: string;
  zoom?: number;
}

export default function GhanaMapClient(props: GhanaMapClientProps) {
  return <GhanaMap {...props} />;
}
