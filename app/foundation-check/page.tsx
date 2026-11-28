import { notFound } from "next/navigation";
import { FoundationDiagnostic } from "@/components/diagnostic/FoundationDiagnostic";

export default function FoundationCheckPage() {
  if (process.env.NODE_ENV !== "development") {
    notFound();
  }

  return <FoundationDiagnostic />;
}
