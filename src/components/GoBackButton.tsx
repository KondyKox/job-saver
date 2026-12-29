import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const GoBackButton = ({ href = "/" }: { href?: string }) => {
  return (
    <Link
      href={href}
      className="text-neutral-400 hover:text-white hover:bg-red-400 px-4 py-2 rounded-2xl transition-colors duration-200 
                    w-fit absolute top-4 left-4 flex justify-center items-center gap-2"
    >
      <ArrowLeft size={18} /> <span className="hidden md:block">Go Back</span>
    </Link>
  );
};

export default GoBackButton;
