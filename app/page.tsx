import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function RegencyLogo({ className } : { className? : string }) {
  return (
    <Image
      height={960}
      width={905}
      src="/Lambang_Kabupaten_Gresik.webp"
      alt="Lambang Kabupaten Gresik"
      className={`h-24 w-24 rounded-[14px] bg-(--color-surface-raised) object-contain p-2 md:h-24 md:w-24 ` + className}
    />
  );
}

function HospitalLogo({ className } : { className? : string }) {
  return (
    <Image
      height={960}
      width={960}
      src="/Lambang_Puskesmas.webp"
      alt="Lambang Puskesmas"
      className={`h-24 w-24 rounded-[14px] bg-(--color-surface-raised) object-contain p-2 md:h-24 md:w-24 ` + className}
    />
  );
}

export default function Home() {
  return (
    <div className="w-full min-h-svh flex flex-col items-center justify-center gap-4">
      <div className="flex flex-row gap-4 md:gap-8">
        <RegencyLogo />
        <HospitalLogo />
      </div>
      <Button variant="link" className="underline text-black" render={<Link href="/login" />}>Masuk Sebagai Pegawai</Button>
    </div>
  );
}
