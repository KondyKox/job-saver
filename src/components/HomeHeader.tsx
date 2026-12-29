import { Search, Settings } from "lucide-react";
import Link from "next/link";

/** `basePath` is "/demo" in the demo. */
const HomeHeader = ({ basePath = "" }: { basePath?: string }) => {
  return (
    <header className="relative flex justify-start sm:justify-center items-center">
      <h1 className="text-4xl sm:text-5xl md:text-6xl">Job Saver</h1>
      <div className="absolute right-0 flex">
        <Link
          href={`${basePath}/search`}
          aria-label="Search"
          className="btn text-neutral-400 hover:text-white"
        >
          <Search />
        </Link>
        <Link
          href={`${basePath}/settings`}
          aria-label="Settings"
          className="btn text-neutral-400 hover:text-white"
        >
          <Settings />
        </Link>
      </div>
    </header>
  );
};

export default HomeHeader;
