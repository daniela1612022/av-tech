import Image from "next/image";

// El logo original es dorado y plateado: se ve bien sobre fondos oscuros.
export function Logo({ className = "h-11 w-auto" }: { className?: string }) {
  return (
    <Image
      src="/img/logo.png"
      alt="ML Global Consultores S.A.S"
      width={383}
      height={132}
      priority
      className={className}
    />
  );
}
