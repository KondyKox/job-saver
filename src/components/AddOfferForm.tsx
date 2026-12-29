"use client";

import { Link2, LoaderCircle, Sparkles } from "lucide-react";
import Link from "next/link";
import { useActionState, useState, useTransition } from "react";
import type { AddOffer } from "./jooble/SaveJobButton";
import SubmitButton from "./SubmitButton";

type Msg = { type: "ok" | "warn" | "error"; text: string; href?: string };

const MSG_COLOR: Record<Msg["type"], string> = {
  ok: "text-green-400",
  warn: "text-yellow-400",
  error: "text-red-400",
};

type ScrapeResult =
  | {
      ok: true;
      data: {
        url: string;
        title: string;
        company: string;
        description: string | null;
      };
    }
  | { ok: false; message: string; existingId?: number };

/** Server actions in the app, localStorage versions in the demo. */
type Props = {
  addOffer: AddOffer;
  scrapeOffer: (url: string) => Promise<ScrapeResult>;
  /** Where offer pages live: "/offers" or "/demo/offers". */
  offersPath?: string;
};

const AddOfferForm = ({
  addOffer,
  scrapeOffer,
  offersPath = "/offers",
}: Props) => {
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [description, setDescription] = useState("");
  const [scrapeMsg, setScrapeMsg] = useState<Msg | null>(null);
  const [scraping, startScraping] = useTransition();

  const [state, formAction] = useActionState(
    async (prev: unknown, formData: FormData) => {
      const result = await addOffer(prev, formData);
      if (!result) {
        // success: addOffer returns nothing, so clear the form
        setUrl("");
        setTitle("");
        setCompany("");
        setDescription("");
        setScrapeMsg(null);
      }
      return result;
    },
    null,
  );

  const handleScrape = (target: string = url) => {
    if (scraping) return;

    setScrapeMsg(null);
    startScraping(async () => {
      const result = await scrapeOffer(target);

      if (!result.ok) {
        setScrapeMsg({
          type: result.existingId ? "warn" : "error",
          text: result.message,
          href: result.existingId ? `${offersPath}/${result.existingId}` : undefined,
        });
        return;
      }

      const { data } = result;
      setUrl(data.url);
      setTitle(data.title);
      setCompany(data.company);
      setDescription(data.description ?? "");
      setScrapeMsg({
        type: "ok",
        text: `Filled from ${new URL(data.url).hostname}. Check it before adding.`,
      });
    });
  };

  return (
    <form
      action={formAction}
      className="bg-neutral-800 rounded-2xl px-4 py-8 flex flex-col gap-4 justify-center items-center w-full"
    >
      {/* URL hero */}
      <div className="flex flex-col gap-2 w-full">
        <div
          className="flex items-center gap-2 rounded-xl border-2 border-green-500/40
                     bg-neutral-900/50 p-2 transition
                     focus-within:border-green-400
                     focus-within:shadow-[0_0_0_4px_rgba(74,222,128,0.15)]"
        >
          <Link2 size={20} className="ml-2 shrink-0 text-green-400" />
          <input
            type="url"
            name="url"
            aria-label="Offer URL"
            placeholder="Paste offer URL..."
            required
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onPaste={(e) => {
              const pasted = e.clipboardData.getData("text").trim();
              if (pasted.startsWith("http")) handleScrape(pasted);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault(); // Enter must not submit the whole form
                handleScrape();
              }
            }}
            className="min-w-0 flex-1 bg-transparent px-2 py-2 text-lg outline-none"
          />
          <button
            type="button"
            onClick={() => handleScrape()}
            disabled={scraping || !url.trim()}
            className="btn flex items-center gap-2 bg-green-500 hover:bg-green-700 disabled:opacity-50"
          >
            {scraping ? (
              <LoaderCircle size={16} className="animate-spin" />
            ) : (
              <Sparkles size={16} />
            )}
            Fetch
          </button>
        </div>

        <p className="text-xs text-neutral-400 text-center">
          Paste a JustJoin link and the fields below fill in automatically.
          Pracuj.pl blocks this, so add those manually.
        </p>
        {scrapeMsg && (
          <p className={`text-sm text-center ${MSG_COLOR[scrapeMsg.type]}`}>
            {scrapeMsg.text}{" "}
            {scrapeMsg.href && (
              <Link href={scrapeMsg.href} className="underline">
                Open it
              </Link>
            )}
          </p>
        )}
      </div>

      <div className="flex items-center gap-3 text-xs uppercase tracking-wide text-neutral-500">
        <hr className="flex-1 border-neutral-600" />
        or fill in manually
        <hr className="flex-1 border-neutral-600" />
      </div>

      <div className="field">
        <input
          type="text"
          id="title"
          name="title"
          placeholder=" "
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <label htmlFor="title">Title</label>
      </div>

      <div className="field">
        <input
          type="text"
          id="company"
          name="company"
          placeholder=" "
          required
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
        <label htmlFor="company">Company</label>
      </div>

      <div className="field">
        <textarea
          id="description"
          name="description"
          placeholder=" "
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <label htmlFor="description">Description</label>
      </div>

      {state?.message && <p className="text-red-400">{state.message}</p>}

      <SubmitButton />
    </form>
  );
};

export default AddOfferForm;
