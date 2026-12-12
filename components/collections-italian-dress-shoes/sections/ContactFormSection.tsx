import GraphicIcon9 from "@/components/collections-italian-dress-shoes/icons/GraphicIcon9";

export default function ContactFormSection() {
  return (
    <form
      method="post"
      action="https://www.acemarks.com/contact#contact_form"
      id="contact_form"
      className="signup-form"
      {...{ acceptCharset: "UTF-8" }}
    >
      <input
        type="hidden"
        name="form_type"
        defaultValue="customer"
        className="text-[color:var(--color-footer-text,_--color-body)] border-[color:var(--color-footer-border,_--color-form-border)] pr-10 w-full mb-0"
      />
      <input
        type="hidden"
        name="utf8"
        defaultValue="✓"
        className="text-[color:var(--color-footer-text,_--color-body)] border-[color:var(--color-footer-border,_--color-form-border)] pr-10 w-full mb-0"
      />
      <fieldset className="relative">
        <input
          name="contact[tags]"
          type="hidden"
          defaultValue="newsletter"
          className="text-[color:var(--color-footer-text,_--color-body)] border-[color:var(--color-footer-border,_--color-form-border)] pr-10 w-full mb-0"
        />
        <div className="field relative">
          <input
            placeholder="Email"
            type="email"
            id="NewsletterForm--sections--20680908112115__footer"
            name="contact[email]"
            autoCapitalize="off"
            autoComplete="email"
            defaultValue=""
            pattern={
              "^([a-zA-Z0-9_\\-\\.]+)@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.)|(([a-zA-Z0-9\\-]+\\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})(\\]?)$"
            }
            title="xxx@xxx.xxx"
            required
            className="text-[color:var(--color-footer-text,_--color-body)] border-[color:var(--color-footer-border,_--color-form-border)] pr-10 w-full mb-0"
            {...{ autocorrect: "off" }}
          />
          <label
            className="field__label py-3.5 px-[17px] absolute flex items-center top-0 left-0 h-12 pointer-events-none text-[color:var(--color-footer-text,_#fff)] [transition:all_.25s_cubic-bezier(.104,.204,.492,1)]"
            htmlFor="NewsletterForm--sections--20680908112115__footer"
          >
            {" Email "}
          </label>
        </div>
        <button
          className="submit text-[color:var(--color-footer-link,_#fff)] absolute bottom-0 right-0 h-full max-h-13 w-10 flex items-center justify-center"
          type="submit"
          aria-label="Enter your email"
        >
          <GraphicIcon9 />
        </button>
      </fieldset>
    </form>
  );
}
