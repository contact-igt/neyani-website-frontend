import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms for using Neyani Eye Hospital’s website, reading eye care information and requesting an appointment.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsAndConditions() {
  return (
    <>
      <h1>Terms &amp; Conditions</h1>
      <p>By using the Neyani Eye Hospital website, you agree to these terms. If you disagree, please stop using the website. You can still contact the hospital by phone.</p>

      <h2>Who these terms cover</h2>
      <p>These terms apply to anyone browsing our service pages, reading doctor profiles or contacting Neyani Eye Hospital through the website. They also apply when you arrange a visit for a child or help another adult book a consultation.</p>
      <p>When you arrange a visit on someone else’s behalf, make sure you have their permission to share their details. A parent or guardian should handle enquiries for a child. Making an appointment for someone does not give you access to their medical records.</p>

      <h2>Eye care information</h2>
      <p>Our pages provide general information about eye conditions and treatments. Only a qualified clinician who examines you can recommend care for your situation. For an emergency, seek immediate medical care. Do not wait for a website or WhatsApp reply.</p>

      <p>Descriptions of procedures, benefits and recovery times are general guides. Your doctor will discuss the options suitable for you after reviewing your medical history and examination findings. Selecting a treatment on the form does not commit you to a procedure or give consent for surgery.</p>

      <h2>Appointment requests</h2>
      <p>Submitting a form or sending a message starts an enquiry. Please wait for our team to confirm your appointment date, time and location before travelling. Doctor availability and clinic hours may change.</p>

      <p>A confirmation message on the website means the form was submitted. If you have not heard from the hospital and need to plan your journey, call the number below to check the status of your request.</p>

      <h2>Changing or cancelling a visit</h2>
      <p>If you cannot attend, contact the hospital with your name, clinic location and appointment time. Our team can check availability for another day. Please confirm the new time with the clinic before making travel arrangements.</p>

      <h2>Fees and insurance</h2>
      <p>Contact the clinic for current consultation fees. The cost of care may depend on the tests your doctor recommends, the procedure you choose and any lenses or other materials involved. Ask the team what an estimate includes before proceeding.</p>
      <p>If you plan to use insurance, bring your policy details and insurance card. The hospital can help with documentation, but your insurer or third-party administrator decides whether to approve a cashless request. Booking through this website does not guarantee coverage.</p>

      <h2>Using the website</h2>
      <p>Provide accurate contact details and only share information you have permission to provide. Do not send spam, impersonate another person or interfere with the site. Our <Link href="/privacy-policy">Privacy Policy</Link> explains how we handle enquiries.</p>

      <h2>Website content and availability</h2>
      <p>You may save or print information from the website for personal use, including to prepare questions for a consultation. Please ask the hospital before republishing photographs, doctor profiles or treatment descriptions for commercial purposes. Do not use the hospital’s name or logo to imply an endorsement.</p>
      <p>Clinic schedules and available services can change before a page is updated. Maintenance or connection problems may also interrupt a form submission. If you see an error or are unsure whether a request went through, call the clinic to check.</p>

      <h2>External services</h2>
      <p>Links to maps, WhatsApp and other websites are provided for convenience. Their operators control their content and availability, and their own terms apply.</p>

      <h2>Questions and complaints</h2>
      <p>For a problem with a booking, tell us which clinic you selected and when you submitted the request. For an error on a page, share the page address and a brief description of the issue. Please avoid including medical records in a website complaint.</p>

      <h2>Governing law and disputes</h2>
      <p>Indian law governs these terms. If you have a concern about the website, please contact us so we can try to resolve it informally. This does not limit your right to pursue remedies available under applicable law.</p>

      <h2>Severability and waiver</h2>
      <p>If a provision is unenforceable, the remaining terms continue to apply. Choosing not to enforce a provision on one occasion does not waive the right to enforce it later.</p>

      <h2>Changes to these terms</h2>
      <p>We may revise these terms when we change our website or the way we accept appointment requests. Revised terms apply to use of the website from the date they are posted. Please check the date below when you return. If you disagree with a change, you can contact the hospital by phone to arrange a visit.</p>
    </>
  );
}
