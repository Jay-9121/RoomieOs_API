import Image from "next/image";
import Link from "next/link";
import { BrandLink } from "@/components/BrandLink";
import room from "@/images/pexels-mographe-34672523.jpg";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="auth-shell">
      <header className="auth-header">
        <div className="auth-header-inner site-width">
          <BrandLink />
          <Link href="/" className="link text-sm">Back to home</Link>
        </div>
      </header>
      <div className="auth-content">
        <div className="auth-photo" aria-hidden="true">
          <Image
            src={room}
            alt=""
            fill
            preload
            quality={90}
            placeholder="blur"
            sizes="(max-width: 760px) 100vw, 55vw"
          />
        </div>
        <main className="auth-sheet">
          <div className="auth-card">{children}</div>
        </main>
      </div>
    </div>
  );
}
