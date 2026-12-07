import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import InquiryForm from "@/components/forms/InquiryForm";
import { site } from "@/config/site";

export const metadata = { title: "Contact us", description: "Questions about an order, sizing or a commission? Get in touch." };

export default function ContactPage() {
  const { email, phone, whatsapp, address, hours } = site.contact;
  return (
    <>
      <PageHero eyebrow="Help" title="Contact us" intro="Questions about an order, sizing or a commission. We reply within one working day." />
      <div className="container-page grid gap-12 pb-24 lg:grid-cols-[1fr_1.6fr]">
        <div className="space-y-8 text-sm">
          {email && (
            <div>
              <p className="label">Email</p>
              <a href={`mailto:${email}`} className="link-underline">{email}</a>
            </div>
          )}
          {phone && (
            <div>
              <p className="label">Phone</p>
              <a href={`tel:${phone.replace(/\s/g, "")}`} className="link-underline">{phone}</a>
            </div>
          )}
          {whatsapp && (
            <div>
              <p className="label">WhatsApp</p>
              <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="link-underline">
                Message us
              </a>
            </div>
          )}
          {address && (
            <div>
              <p className="label">Studio</p>
              <p className="whitespace-pre-line">{address}</p>
            </div>
          )}
          {hours && (
            <div>
              <p className="label">Hours</p>
              <p>{hours}</p>
            </div>
          )}
          <div>
            <p className="label">Press and wholesale</p>
            <p className="text-ink/75">Send us a message through the form and we will pass it to the right person.</p>
          </div>
        </div>
        <Suspense>
          <InquiryForm type="contact" />
        </Suspense>
      </div>
    </>
  );
}
