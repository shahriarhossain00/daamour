export default function ComingSoon({
  className = "",
  labelClassName = "",
  dark = false,
  ...props
}) {
  return (
    <div
      {...props}
      className={
        "flex items-center justify-center " +
        (dark ? "bg-[#1C1D24] text-white/60 " : "bg-[#EDEAE6] text-[#8A8580] ") +
        className
      }
    >
      <span
        className={
          "px-2 text-center text-[10px] font-medium tracking-[0.15em] whitespace-nowrap uppercase md:text-xs md:tracking-[0.2em] lg:text-sm " +
          labelClassName
        }
      >
        Coming Soon
      </span>
    </div>
  );
}
