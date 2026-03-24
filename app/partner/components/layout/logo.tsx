import Image from "next/image";

export default function Logo({ logoUrl }: { logoUrl?: string }) {
  return (
    <Image
      src={logoUrl || "/logo.png"}
      width={30}
      height={30}
      className="me-1 rounded-[5px] transition-all group-data-collapsible:size-6 group-data-[collapsible=icon]:size-8"
      alt="shadcn ui kit png logo"
    />
  );
}
