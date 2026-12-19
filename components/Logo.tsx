import Image from "next/image";

export default function Logo({
  className = "",
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-lg border border-ink/10 bg-white">
        <Image
          src="/vendingo_mark.png"
          alt=""
          width={30}
          height={30}
          priority
          className="h-[30px] w-[30px] object-contain"
        />
      </span>
      <span
        className={`font-display text-[15px] font-bold tracking-tight ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        Vend<span className="text-violet">ingo</span>
      </span>
    </span>
  );
}
