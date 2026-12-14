import type { Metadata } from "next";
import { ContactInvite } from "@/components/sections/ContactInvite";
import { PageHeader } from "@/components/sections/PageHeader";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { TextSlot } from "@/components/ui/TextSlot";

export const metadata: Metadata = {
  title: "Donate / Support",
  description: "How individuals and organisations can support Deep Democracy Institute Kenya.",
};

export default function Support() {
  return (
    <>
      <PageHeader title="Donate and support" intro="How individuals and organisations can support the institute." image="support-hero" side />
      <section className="section bg-paper">
        <div className="wrap grid gap-12 md:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h2">As an individual</h2>
            <TextSlot className="mt-5" need="approved ways to give, such as M-Pesa Paybill and account name, or bank details" />
          </div>
          <div>
            <h2 className="h2">As an organisation</h2>
            <TextSlot className="mt-5" need="sponsorship, grant or in-kind options, and registration details for donors" />
          </div>
        </div>
      </section>
      <section className="section wrap">
        <h2 className="h2">What your support makes possible</h2>
        <TextSlot className="mt-5 max-w-3xl" need="a short, accurate description of what donations fund" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <ImageSlot id="support-impact-1" sizes="(min-width: 640px) 50vw, 100vw" />
          <ImageSlot id="support-impact-2" sizes="(min-width: 640px) 50vw, 100vw" />
        </div>
      </section>
      <ContactInvite title="Talk to us about supporting the institute" text="We are happy to answer questions before you decide." />
    </>
  );
}
