import DesktopHero from "@/components/desktop/homepage/DesktopHero";
import DesktopProducts from "@/components/desktop/homepage/DesktopProducts";
import DesktopAbout from "@/components/desktop/homepage/DesktopAbout";
import DesktopBestSeller from "@/components/desktop/homepage/DesktopBestSeller";
import DesktopFragrance from "@/components/desktop/homepage/DesktopFragrance";
import DesktopFooter from "@/components/desktop/homepage/DesktopFooter";
import TabletHero from "@/components/tablet/homepage/TabletHero";
import TabletProducts from "@/components/tablet/homepage/TabletProducts";
import TabletAbout from "@/components/tablet/homepage/TabletAbout";
import TabletBestSeller from "@/components/tablet/homepage/TabletBestSeller";
import TabletFragrance from "@/components/tablet/homepage/TabletFragrance";
import TabletFooter from "@/components/tablet/homepage/TabletFooter";
import MobileHero from "@/components/mobile/homepage/MobileHero";
import MobileProducts from "@/components/mobile/homepage/MobileProducts";
import MobileAbout from "@/components/mobile/homepage/MobileAbout";
import MobileBestSeller from "@/components/mobile/homepage/MobileBestSeller";
import MobileFragrance from "@/components/mobile/homepage/MobileFragrance";
import MobileFooter from "@/components/mobile/homepage/MobileFooter";

export default function Home() {
  return (
    <main>
      <div className="hidden lg:block">
        <DesktopHero />
        <DesktopProducts />
        <DesktopAbout />
        <DesktopBestSeller />
        <DesktopFragrance />
        <DesktopFooter />
      </div>

      <div className="hidden md:block lg:hidden">
        <TabletHero />
        <TabletProducts />
        <TabletAbout />
        <TabletBestSeller />
        <TabletFragrance />
        <TabletFooter />
      </div>

      <div className="block md:hidden">
        <MobileHero />
        <MobileProducts />
        <MobileAbout />
        <MobileBestSeller />
        <MobileFragrance />
        <MobileFooter />
      </div>
    </main>
  );
}
