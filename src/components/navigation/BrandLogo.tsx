import Image from "next/image";

export default function BrandLogo() {
  return (
    <span className="relative block h-11 w-[124px] shrink-0 overflow-clip rounded-sm bg-[#ecdcc6] sm:w-40">
      <Image
        src="/CB%20Final%20Variation%20PNG/CHAI%20BYTES%20Horizontal%20logo.png"
        alt=""
        width={192}
        height={192}
        className="absolute left-1/2 top-1/2 h-auto w-[126%] max-w-none -translate-x-1/2 -translate-y-1/2"
      />
    </span>
  );
}
