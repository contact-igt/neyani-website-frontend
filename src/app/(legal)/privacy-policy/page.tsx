import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Neyani Eye Hospital handles website enquiries and appointment details, and how to make a privacy request.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicy() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p>This policy explains how Neyani Eye Hospital handles personal information when you visit our website or contact us about an appointment.</p>

      <p>This policy covers information you share through our website forms and the contact options linked here. If you have questions about records from a consultation, test or surgery, please contact the clinic where you received care.</p>

      <h2>Information you share with us</h2>
      <p>When you request an appointment, we ask for your name, mobile number and the service or treatment you are interested in. The contact page also asks for a short message. We record the time of your request and which form you used.</p>
      <p>A brief message such as “I would like to arrange a cataract consultation in Gandhidham” is enough. Please leave medical reports, prescriptions, identity documents and insurance numbers out of the form. You can discuss these with the hospital team during your visit.</p>

      <h2>How we use your information</h2>
      <p>Our team uses your treatment selection and message to understand your enquiry. We use your phone number to answer questions, check which clinic you prefer and discuss available appointment times.</p>
      <p>If you need to change a visit, your name and phone number help us find the original request. We may contact you again to clarify details or let you know about a change in the doctor’s availability.</p>

      <h2>Enquiries for children and family members</h2>
      <p>If you are arranging an eye examination for a child, please have a parent or guardian provide their own contact number. For another adult, ask their permission before sharing their information and tell us who should receive the callback.</p>

      <h2>Website hosting and appointment records</h2>
      <p>Our hosting provider processes requests from your browser to display pages and deliver form submissions. We may use Google Sheets to organise appointment enquiries. If the connection to Google Sheets has not been set up, the website records the submitted details in server logs.</p>

      <h2>Google Maps, fonts and WhatsApp</h2>
      <p>Our website loads fonts from Google and displays a Google map on the contact page. When these resources load, your browser sends Google technical information such as your IP address. This can happen even if you do not submit an appointment form.</p>
      <p>If you choose WhatsApp, you can review the message before sending it. Once sent, your phone number and message are visible to the hospital account. WhatsApp’s own privacy policy applies to its handling of the conversation.</p>

      <h2>When we share information</h2>
      <p>Hospital staff and service providers may need access to process your request or maintain the website. We may also disclose information to meet a legal obligation, respond to a lawful request from an authority or protect patient safety.</p>

      <h2>How long we keep information</h2>
      <p>We keep enquiry details for as long as needed to respond, coordinate your appointment and handle follow-up questions. We may need to retain relevant correspondence longer if a complaint is open or a legal obligation requires it.</p>
      <p>A request to delete a website enquiry does not automatically remove clinical records created during a hospital visit. Please specify which records you are asking about so we can direct your request to the appropriate team.</p>

      <h2>Keeping your details secure</h2>
      <p>No online form or storage system can guarantee complete security. If you share a phone with other people, consider who may see incoming messages or answer a callback. You can call the hospital directly if you prefer to discuss your enquiry in private.</p>

      <h2>Your privacy requests</h2>
      <p>You can ask what information we hold about an enquiry, correct an error, request deletion or withdraw permission for further contact. If you entered the wrong phone number, please call us promptly so we can update the request.</p>
      <p>Use the number below and tell us the approximate date of your enquiry and the form or contact method you used. We may need to verify your identity before discussing or changing personal details. If you have a concern about how we handled your information, ask to speak with the hospital administration.</p>

      <h2>Changes to this policy</h2>
      <p>We will publish changes here and update the date below.</p>
    </>
  );
}
