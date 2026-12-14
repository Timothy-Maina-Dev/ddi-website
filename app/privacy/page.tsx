import type { Metadata } from "next";
import { TextSlot } from "@/components/ui/TextSlot";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "How Deep Democracy Institute Kenya handles personal information sent through this website.",
};

export default function Privacy() {
  return (
    <article className="wrap max-w-4xl py-12 md:py-20">
      <h1 className="h1">Privacy notice</h1>
      <p className="mt-6 rounded-brand border-l-4 border-gold bg-paper p-5">
        This is a draft that describes how the website works today. {site.shortName} should have it reviewed before launch.
      </p>

      <h2 className="h3 mt-10">What we collect</h2>
      <p className="mt-3">
        When you use the contact form, we receive your name, email address, phone number if you choose to give it, the subject and your
        message. Our server also briefly uses your internet address to limit repeated form submissions.
      </p>

      <h2 className="h3 mt-8">Why we use it</h2>
      <p className="mt-3">We use these details to read and answer your enquiry. We do not sell them or use them for advertising.</p>

      <h2 className="h3 mt-8">Where it goes</h2>
      <p className="mt-3">
        Messages are delivered to the institute&apos;s inbox by an email delivery service. The website itself does not keep a database of
        messages.
      </p>

      <h2 className="h3 mt-8">Cookies and tracking</h2>
      <p className="mt-3">This website does not set advertising or analytics cookies.</p>

      <h2 className="h3 mt-8">How long we keep messages</h2>
      <TextSlot className="mt-3" need="how long enquiries stay in the institute's inbox" />

      <h2 className="h3 mt-8">Your choices</h2>
      <p className="mt-3">You can ask to see, correct or delete the personal information you have sent us.</p>
      <TextSlot className="mt-3" need="contact person or email address for privacy requests">
        {site.contact.email}
      </TextSlot>
    </article>
  );
}
