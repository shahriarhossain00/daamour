import ContactHero from "@/components/contact/ContactHero";
import ContactFormSection from "@/components/contact/ContactFormSection";
import ContactInfoBar from "@/components/contact/ContactInfoBar";
import ContactLocation from "@/components/contact/ContactLocation";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Contact | d'Aamour",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <ContactHero />
      <ContactFormSection />
      <ContactInfoBar />
      <ContactLocation />
      <Footer />
    </main>
  );
}
