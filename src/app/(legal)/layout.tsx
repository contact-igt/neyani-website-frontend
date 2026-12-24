import Link from "next/link";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import WhatsAppFAB from "@/components/WhatsAppFAB/WhatsAppFAB";
import { hospital } from "@/content/hospital";
import styles from "./legal.module.css";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <article>
          {children}
          <h2>Contact us</h2>
          <p>
            Call Neyani Eye Hospital at <a href={hospital.phoneUrl}>{hospital.phone}</a> or
            visit our <Link href="/contact">contact page</Link> for clinic hours and directions.
          </p>
          <p>{hospital.address}</p>
          <small>Last updated <time dateTime="2026-12-24">24 December 2026</time></small>
        </article>
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  );
}
