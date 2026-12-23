import Link from "next/link";
import { PublicStoreSettings } from "@/types/database";

export default function SiteFooter({ store }: { store: PublicStoreSettings }) {
  const hasVerifiedLicense =
    store.license_number &&
    !store.license_number.toUpperCase().includes("PENDING");

  return (
    <footer className="bg-forest text-alabaster py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-alabaster/80">
          <div className="space-y-2">
            <p className="text-lg font-semibold text-alabaster">{store.name}</p>
            <p className="leading-relaxed">
              General Retail Medical Store committed to dependable pharmacy
              services and everyday healthcare essentials.
            </p>
            {hasVerifiedLicense && (
              <p className="font-mono text-xs">
                Drug Licence No.: {store.license_number}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <p className="font-semibold text-alabaster">Quick Links</p>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              <Link href="/" className="hover:text-alabaster underline">Home</Link>
              <Link href="/about" className="hover:text-alabaster underline">About Store</Link>
              <Link href="/medicines" className="hover:text-alabaster underline">Medicines</Link>
              <Link href="/dispensary" className="hover:text-alabaster underline">Dispensary</Link>
              <Link href="/pharmacist" className="hover:text-alabaster underline">Pharmacist</Link>
              <Link href="/drug-licence" className="hover:text-alabaster underline">Drug Licence</Link>
              <Link href="/store-qr" className="hover:text-alabaster underline">Store QR</Link>
              <Link href="/contact" className="hover:text-alabaster underline">Contact</Link>
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="font-semibold text-alabaster">Store Contact &amp; Hours</p>
            <p>{store.address}</p>
            <p className="font-mono text-xs">
              <a href="tel:+918172957977" className="hover:text-alabaster underline">+91 81729 57977</a>
              {" • "}
              <a href="tel:+919936774519" className="hover:text-alabaster underline">+91 99367 74519</a>
              {" • "}
              {store.email}
            </p>
            <p className="font-mono text-xs">Open 24 Hours (24/7)</p>
          </div>
        </div>

        <div className="pt-6 border-t border-alabaster/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-alabaster/70">
          <p>© {new Date().getFullYear()} {store.name}. All rights reserved.</p>
          <Link href="/admin" className="hover:text-alabaster underline font-mono">
            Admin Portal
          </Link>
        </div>
      </div>
    </footer>
  );
}
