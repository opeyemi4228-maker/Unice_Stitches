import PageHero from "@/components/PageHero";
import Prose from "@/components/Prose";
import { site } from "@/config/site";

export const metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy policy" intro="Last updated December 2026" />
      <Prose>
        <p>
          This policy explains what personal information {site.name} collects when you use this website, why we
          collect it and the choices you have.
        </p>
        <h2>What we collect</h2>
        <ul>
          <li>Account details: your name, email address and profile picture when you create an account.</li>
          <li>Order details: delivery addresses, phone numbers, the items you order and your order history.</li>
          <li>Messages: what you send us through the contact and made-to-measure forms, including measurements.</li>
          <li>Newsletter: your email address if you join our mailing list.</li>
          <li>Your shopping bag, which is stored in your browser or, when you are signed in, in your account.</li>
        </ul>
        <h2>How we use it</h2>
        <ul>
          <li>To process, make, deliver and support your orders.</li>
          <li>To reply to your messages and commission requests.</li>
          <li>To send newsletters you asked for. Every email includes a way to unsubscribe.</li>
        </ul>
        <p>We do not sell your personal information.</p>
        <h2>Who processes it</h2>
        <p>
          We use trusted providers to run the store: account sign-in is handled by Clerk, our data is stored
          in a MongoDB database, and product photos are hosted by Cloudinary. They process data only on our behalf.
        </p>
        <h2>Cookies</h2>
        <p>
          We use only the cookies needed to keep you signed in and to keep the site secure. Your bag is saved
          in your browser&apos;s local storage. We do not use advertising cookies.
        </p>
        <h2>Your rights</h2>
        <p>
          You can ask to see, correct or delete the information we hold about you at any time
          {site.contact.email ? (
            <>
              {" "}by emailing <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            </>
          ) : null}
          . You can delete your account from the account menu once signed in.
        </p>
      </Prose>
    </>
  );
}
