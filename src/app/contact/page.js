import ContactHero from "@/components/contact/ContactHero";
import ContactFormSection from "@/components/contact/ContactFormSection";
import ContactInfoBar from "@/components/contact/ContactInfoBar";
import ContactLocation from "@/components/contact/ContactLocation";
import Footer from "@/components/layout/Footer";
import { api, firstItem, orNull } from "@/lib/api";

export const metadata = {
  title: "Contact | d'Aamour",
};

export default async function ContactPage() {
  const [hero, info, links] = (
    await Promise.all([
      orNull(api.contact.hero()),
      orNull(api.contact.info()),
      orNull(api.contact.links()),
    ])
  ).map((data) => (data ? firstItem(data) : null));

  return (
    <main className="min-h-screen bg-white">
      <ContactHero data={hero} links={links} />
      <ContactFormSection data={hero} />
      <ContactInfoBar info={info} links={links} />
      <ContactLocation address={info?.address} />
      <Footer />
    </main>
  );
}
