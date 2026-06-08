import logo from "@/assets/logo.png";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <img
        src={logo}
        alt="ASKAI by Zeks"
        className="h-10 w-auto object-contain"
      />
    </div>
  );
}