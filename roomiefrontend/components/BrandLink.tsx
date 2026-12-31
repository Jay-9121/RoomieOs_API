import Image from "next/image";
import Link from "next/link";
import logo from "@/images/logo.png";

export function BrandLink() {
  return (
    <Link href="/" className="wordmark" aria-label="Roomie OS home">
      <span className="wordmark-crop">
        <Image src={logo} alt="" sizes="232px" />
      </span>
    </Link>
  );
}
