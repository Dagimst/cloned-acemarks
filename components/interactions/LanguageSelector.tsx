"use client";

import { useEffect, useState, type ChangeEvent } from "react";
import { LANGUAGE_CHANGE_EVENT, LANGUAGE_KEY, type Locale } from "./SiteLanguage";

export default function LanguageSelector() {
  const [locale, setLocale] = useState<Locale>("en");

  useEffect(() => {
    setLocale(window.localStorage.getItem(LANGUAGE_KEY) === "am" ? "am" : "en");
  }, []);

  function changeLanguage(nextLocale: Locale) {
    setLocale(nextLocale);
    window.localStorage.setItem(LANGUAGE_KEY, nextLocale);
    window.dispatchEvent(new Event(LANGUAGE_CHANGE_EVENT));
  }

  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    changeLanguage(event.target.value === "am" ? "am" : "en");
  }

  return (
    <div className="select ml-0 relative mb-0 mt-0 mr-[15px]">
      <label
        htmlFor="site-language"
        className="footer_locale_code max-[768px]:relative! max-[768px]:top-0! absolute left-0 top-[-25px] text-[color:#fff]"
      >
        Language:
      </label>
      <select
        id="site-language"
        value={locale}
        onChange={handleChange}
        className="thb-language-code resize-select overflow-hidden m-0 [background:none] [border:1px_solid_rgba(var(--color-footer-border-rgb,_#fff),.4)] pt-3 pr-7.5 pb-3 pl-[17px] h-auto text-[length:.75rem] leading-[1] w-25 [text-overflow:ellipsis] [transition-property:color] text-[color:inherit] [background-repeat:no-repeat] [background-position:right_10px_center] [background-size:12px_10px]"
      >
        <option value="en" className="text-[color:#000]">English</option>
        <option value="am" className="text-[color:#000]">አማርኛ</option>
      </select>
    </div>
  );
}
