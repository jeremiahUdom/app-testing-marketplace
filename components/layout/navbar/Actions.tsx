import Link from "next/link";

const Actions = () => {
  return (
    <div className="flex items-center gap-4 border border-amber-50">
      <Link
        href="/signup"
        className="
          rounded-lg
          bg-primary
          px-5
          py-2.5
          text-base
          font-medium
          text-foreground
          transition-all
          duration-200
          hover:scale-[1.02]
          hover:opacity-90
        "
      >
        Get Started
      </Link>
    </div>
  );
};

export default Actions;