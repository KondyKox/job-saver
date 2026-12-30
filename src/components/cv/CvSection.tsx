import { deleteCv } from "@/app/actions/cv";
import { getCvInfo } from "@/lib/cv";
import { FileText } from "lucide-react";
import { connection } from "next/server";
import CvUploadForm from "./CvUploadForm";

const formatDate = (d: Date) =>
  d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Europe/Warsaw",
  });

/** Separate from SettingsForm, because a form can't contain another form. */
const CvSection = async () => {
  await connection();
  const cv = await getCvInfo();

  return (
    <section className="bg-neutral-800 p-4 rounded-2xl flex flex-col gap-4 lg:shrink-0 lg:gap-2">
      <h2>CV</h2>

      {cv && (
        <div className="flex items-center justify-between gap-4 rounded-xl p-4 lg:py-2 bg-neutral-700">
          <div className="min-w-0">
            {/* <a>, not <Link>: this is a file, not a page */}
            <a
              href="/api/cv"
              target="_blank"
              className="flex items-center gap-2 underline"
            >
              <FileText size={16} className="shrink-0" />
              <span className="truncate">{cv.fileName}</span>
            </a>
            <p className="text-xs text-neutral-400">
              {Math.ceil(cv.size / 1024)} KB, uploaded {formatDate(cv.updatedAt)}
            </p>
          </div>
          <form action={deleteCv}>
            <button
              type="submit"
              className="text-sm text-red-400 hover:underline cursor-pointer"
            >
              Remove
            </button>
          </form>
        </div>
      )}

      <CvUploadForm hasCv={cv !== null} />
    </section>
  );
};

export default CvSection;
