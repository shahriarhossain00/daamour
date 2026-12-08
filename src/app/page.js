import DesktopHero from "@/components/desktop/DesktopHero";
import DesktopProducts from "@/components/desktop/DesktopProducts";
import DesktopAbout from "@/components/desktop/DesktopAbout";
import DesktopBestSeller from "@/components/desktop/DesktopBestSeller";
import DesktopFragrance from "@/components/desktop/DesktopFragrance";
import DesktopFooter from "@/components/desktop/DesktopFooter";
import TabletHero from "@/components/tablet/TabletHero";
import TabletProducts from "@/components/tablet/TabletProducts";
import TabletAbout from "@/components/tablet/TabletAbout";
import TabletBestSeller from "@/components/tablet/TabletBestSeller";
import TabletFragrance from "@/components/tablet/TabletFragrance";
import TabletFooter from "@/components/tablet/TabletFooter";
import MobileHero from "@/components/mobile/MobileHero";
import MobileProducts from "@/components/mobile/MobileProducts";
import MobileAbout from "@/components/mobile/MobileAbout";
import MobileBestSeller from "@/components/mobile/MobileBestSeller";
import MobileFragrance from "@/components/mobile/MobileFragrance";
import MobileFooter from "@/components/mobile/MobileFooter";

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
