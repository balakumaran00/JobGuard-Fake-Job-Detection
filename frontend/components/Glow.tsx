export default function Glow() {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-blue-500/15 blur-[100px]" />
        <div className="absolute top-20 right-[-140px] h-[480px] w-[480px] rounded-full bg-green-500/10 blur-[100px]" />
        <div className="absolute bottom-[-160px] left-[-120px] h-[520px] w-[520px] rounded-full bg-fuchsia-500/10 blur-[110px]" />
      </div>
    );
  }
  