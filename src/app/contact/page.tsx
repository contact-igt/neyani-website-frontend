import type { Metadata } from "next";
import { absoluteUrl } from "@/config/site";
import { getOpenGraphMetadata } from "@/config/metadata";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Clock3, Eye, MapPin, MessageCircle, Phone } from "lucide-react";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import WhatsAppFAB from "@/components/WhatsAppFAB/WhatsAppFAB";
import { hospital } from "@/content/hospital";
import AppointmentForm from "./AppointmentForm";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  alternates: {
    canonical: absoluteUrl("/contact"),
  },
  openGraph: getOpenGraphMetadata("/contact"),
  title: "Contact — Gandhidham & Bhachau",
  description:
    "Find Neyani Eye Hospital's locations in Gandhidham and Bhachau, Kutch. View location details and contact the hospital to enquire about eye consultations and appointments.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <section className={styles.hero} aria-labelledby="contact-title">
          <div className={`container ${styles.heroInner}`}>
            <div className={styles.heroCopy}>
              <p><span /> Appointments &amp; enquiries</p>
              <h1 id="contact-title">Your eye care visit,<br /><span>made simple.</span></h1>
              <div className={styles.heroText}>Share a few details below and our team will help arrange a suitable consultation at Neyani Eye Hospital.</div>
              <div className={styles.heroDoctor}>
                <Image src="/doctor-yajuvendra-office.jpg" alt="Dr. Yajuvendra Singh Rathore in his consultation office at Neyani Eye Hospital" fill priority quality={95} sizes="(max-width: 850px) 92vw, 48vw" />
              </div>
              <div className={styles.heroActions}>
                <Link href="#appointment">Book an appointment <i><ArrowRight size={17} aria-hidden="true" /></i></Link>
                <a href={hospital.phoneUrl}><Phone size={17} aria-hidden="true" />{hospital.phone}</a>
              </div>
              <ul><li><Check size={15} />Specialist eye care</li><li><Check size={15} />Gandhidham, Kutch</li></ul>
            </div>
          </div>
        </section>

        <section className={styles.appointment} id="appointment" aria-labelledby="appointment-heading">
          <div className="container">
            <div className={styles.appointmentGrid}>
              <aside className={styles.contactCard} aria-labelledby="contact-info-heading">
                <div className={styles.contactHeading}>
                  <p>Contact us</p>
                  <h2 id="contact-info-heading">Let’s plan your visit</h2>
                  <span>Our team will help with appointments, directions and questions about your eye-care visit.</span>
                </div>
                <div className={styles.contactList}>
                  <a href={hospital.phoneUrl}><i><Phone size={18} /></i><span><small>Phone</small><strong>{hospital.phone}</strong></span></a>
                  <a href={hospital.whatsappUrl} target="_blank" rel="noreferrer"><i><MessageCircle size={18} /></i><span><small>WhatsApp</small><strong>Message our appointment desk</strong></span></a>
                  <div><i><MapPin size={18} /></i><span><small>Our location</small><strong>{hospital.address}</strong></span></div>
                  <div><i><Clock3 size={18} /></i><span><small>Consultation hours</small><strong>{hospital.hours.weekdays}<br />{hospital.hours.morning} &amp; {hospital.hours.evening}</strong></span></div>
                </div>
              </aside>

              <AppointmentForm />
            </div>

            <div className={styles.location} aria-labelledby="location-heading">
              <div className={styles.locationHeading}>
                <div><p>Find us in Gandhidham</p><h2 id="location-heading">Visit Neyani Eye Hospital</h2></div>
                <a href="https://www.google.com/maps/search/?api=1&query=Neyani+Eye+Hospital+Gandhidham" target="_blank" rel="noreferrer">Get directions <ArrowRight size={16} aria-hidden="true" /></a>
              </div>
              <div className={styles.mapFrame}>
                <iframe
                  title="Map showing Neyani Eye Hospital in Gandhidham"
                  src="https://www.google.com/maps?q=Neyani%20Eye%20Hospital%2C%20Gayatri%20Mandir%20Road%2C%20Gandhidham%2C%20Gujarat&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>

            <div className={styles.location} aria-labelledby="bhachau-location-heading">
              <div className={styles.locationHeading}>
                <div>
                  <p>OPD consultations</p>
                  <h2 id="bhachau-location-heading">Bhachau OPD Centre</h2>
                </div>
              </div>
              <aside className={styles.contactCard} style={{ minHeight: "auto", maxWidth: "680px" }}>
                <div className={styles.contactHeading}>
                  <p>OPD Consultation Centre</p>
                  <h3 style={{ marginTop: "10px", color: "var(--text-on-dark)", fontSize: "clamp(26px, 2.8vw, 36px)", fontWeight: 750, letterSpacing: "-0.04em" }}>
                    Bhachau OPD Centre
                  </h3>
                  <span>OPD consultation services for patients across Bhachau and the wider Kutch region.</span>
                </div>
                <div className={styles.contactList}>
                  <div>
                    <i><MapPin size={18} aria-hidden="true" /></i>
                    <span>
                      <small>Address</small>
                      <strong>Neyani Eye Hospital, 1st Floor, Jyoti Medical, Opposite Old Post Office, Bhachau, Kutch, Gujarat, India.</strong>
                    </span>
                  </div>
                  <div>
                    <i><Eye size={18} aria-hidden="true" /></i>
                    <span>
                      <small>Location type</small>
                      <strong>OPD consultations</strong>
                    </span>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  );
}
