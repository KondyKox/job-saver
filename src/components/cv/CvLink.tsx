import { getCvInfo } from "@/lib/cv";
import { FileText } from "lucide-react";
import Link from "next/link";
import { connection } from "next/server";

/** Opens the uploaded CV, or leads to Settings when there is none. */
const CvLink = async () => {
  await connection();
  const cv = await getCvInfo();
  const className = "btn flex justify-center items-center gap-2 bg-neutral-700 hover:bg-neutral-600";

  return cv ? (
    <a href="/api/cv" target="_blank" className={className}>
      <FileText size={16} /> Open my CV
    </a>
  ) : (
    <Link href="/settings" className={className}>
      <FileText size={16} /> Add your CV in Settings
    </Link>
  );
};

export default CvLink;
