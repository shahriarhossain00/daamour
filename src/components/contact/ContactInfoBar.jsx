import SocialLinks from "@/components/contact/SocialLinks";

function LocationIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-6"
    >
      <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-6"
    >
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7.5 8 5.5 8-5.5" />
    </svg>
  );
}

function InfoItem({ icon, label, children, delay = "0ms" }) {
  return (
    <div data-reveal="up" style={{ "--reveal-delay": delay }} className="flex items-center gap-3.5">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#fdf6f6] text-[#202020] lg:size-[54px] lg:rounded-xl">
        {icon}
      </span>
      <div className="flex min-w-0 flex-col">
        <span className="font-['Manrope',sans-serif] text-xs leading-[135%] text-[#737373] lg:text-[length:clamp(0.75rem,0.97vw,1rem)]">
          {label}
        </span>
        <span className="font-['Manrope',sans-serif] text-base leading-[135%] break-words text-[#202020] lg:text-[length:clamp(1rem,1.39vw,1.5rem)]">
          {children}
        </span>
      </div>
    </div>
  );
}

function Divider() {
  return <span aria-hidden="true" className="hidden h-6 w-px bg-[#202020]/10 lg:block" />;
}

export default function ContactInfoBar({ info, links }) {
  const email = info?.email || "support@daamour.com";

  return (
    <section className="section-x w-full bg-white py-8 md:py-10 lg:py-[2.78vw]">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:flex lg:flex-nowrap lg:items-center lg:justify-between">
        <InfoItem icon={<LocationIcon />} label="Address">
          {info?.address || "Office Location Goes Here"}
        </InfoItem>

        <Divider />

        <InfoItem icon={<MailIcon />} label="You can email here" delay="150ms">
          <a href={`mailto:${email}`} className="hover:underline">
            {email}
          </a>
        </InfoItem>

        <Divider />

        <div
          data-reveal="up"
          style={{ "--reveal-delay": "300ms" }}
          className="md:col-span-2 lg:col-auto"
        >
          <SocialLinks links={links} variant="onLight" />
        </div>
      </div>
    </section>
  );
}
