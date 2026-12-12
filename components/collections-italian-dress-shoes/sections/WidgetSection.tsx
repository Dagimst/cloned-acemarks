import ContactFormSection from "@/components/collections-italian-dress-shoes/sections/ContactFormSection";

export default function WidgetSection() {
  return (
    <div className="widget mb-10 max-[768px]:mb-0!">
      <div className="thb-widget-title max-[768px]:justify-center! max-[768px]:text-[length:14px]! flex items-center justify-between leading-[1] text-[length:14px] tracking-[.1em] mb-5 font-[600] w-full">
        Sign Up and Get 10% OFF
      </div>
      <p className="text-[length:14px] max-[768px]:text-[length:14px] max-[768px]:text-center">
        Sign up to our newsletter and get instant 10% coupon for your first order.
      </p>
      <div className="signup-container mb-0">
        <ContactFormSection />
      </div>
    </div>
  );
}
