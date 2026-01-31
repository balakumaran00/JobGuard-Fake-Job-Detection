import { cn } from "@/lib/cn";

export default function FeatureCard({
  title,
  desc,
  icon,
  className,
}: {
  title: string;
  desc: string;
  icon: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10">
          <span className="text-xl">{icon}</span>
        </div>
        <h3 className="text-lg font-bold">{title}</h3>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-white/70">{desc}</p>
    </div>
  );
}
