import GraphicIcon10 from "@/components/collections-italian-dress-shoes/icons/GraphicIcon10";

export default function FooterLocalizationSection() {
  return (
    <form
      method="post"
      action="https://www.acemarks.com/localization"
      id="FooterLocalization"
      className="shopify-localization-form inline-flex"
      encType="multipart/form-data"
      {...{ acceptCharset: "UTF-8" }}
    >
      <input type="hidden" name="form_type" defaultValue="localization" />
      <input type="hidden" name="utf8" defaultValue="✓" />
      <input type="hidden" name="_method" defaultValue="put" />
      <input type="hidden" name="return_to" defaultValue="/collections/italian-dress-shoes" />
      <div className="select ml-0 relative mb-0 mt-0 mr-[15px]">
        <label
          htmlFor="thb-language-code-FooterLocalization"
          className="footer_locale_code max-[768px]:relative! max-[768px]:top-0! absolute left-0 top-[-25px] text-[color:#fff]"
        >
          Language:
        </label>
        <select
          id="thb-language-code-FooterLocalization"
          name="locale_code"
          className="thb-language-code resize-select overflow-hidden m-0 [background:none] [border:1px_solid_rgba(var(--color-footer-border-rgb,_#fff),.4)] pt-3 pr-7.5 pb-3 pl-[17px] h-auto text-[length:.75rem] leading-[1] w-25 [text-overflow:ellipsis] [transition-property:color] text-[color:inherit] [background-repeat:no-repeat] [background-position:right_10px_center] [background-size:12px_10px]"
        >
          <option value="en" className="text-[color:#000]">
            English
          </option>
        </select>
        <div className="select-arrow hidden absolute top-[50%] right-3 mt-[-3.5px] pointer-events-none leading-[0] max-[768px]:top-[60%]! max-[768px]:right-[35px]! max-[768px]:mt-0!">
          <GraphicIcon10 />
        </div>
      </div>
      <div className="select ml-0 relative mb-0 mt-0 mr-[15px]">
        <label
          htmlFor="thb-currency-code-FooterLocalization"
          className="footer_country_code max-[768px]:relative! max-[768px]:top-0! absolute left-0 top-[-25px] text-[color:#fff]"
        >
          Currency:
        </label>
        <select
          id="thb-currency-code-FooterLocalization"
          name="country_code"
          className="thb-currency-code resize-select overflow-hidden m-0 [background:none] [border:1px_solid_rgba(var(--color-footer-border-rgb,_#fff),.4)] pt-3 pr-7.5 pb-3 pl-[17px] h-auto text-[length:.75rem] leading-[1] w-25 [text-overflow:ellipsis] [transition-property:color] text-[color:inherit] [background-repeat:no-repeat] [background-position:right_10px_center] [background-size:12px_10px]"
        >
          <option value="AF" className="text-[color:#000]">
            Afghanistan (AFN ؋)
          </option>
          <option value="AX" className="text-[color:#000]">
            Åland Islands (EUR €)
          </option>
          <option value="AL" className="text-[color:#000]">
            Albania (ALL L)
          </option>
          <option value="DZ" className="text-[color:#000]">
            Algeria (DZD د.ج)
          </option>
          <option value="AD" className="text-[color:#000]">
            Andorra (EUR €)
          </option>
          <option value="AO" className="text-[color:#000]">
            Angola (USD $)
          </option>
          <option value="AI" className="text-[color:#000]">
            Anguilla (XCD $)
          </option>
          <option value="AG" className="text-[color:#000]">
            {"Antigua & Barbuda (XCD $)"}
          </option>
          <option value="AR" className="text-[color:#000]">
            Argentina (USD $)
          </option>
          <option value="AM" className="text-[color:#000]">
            Armenia (AMD դր.)
          </option>
          <option value="AW" className="text-[color:#000]">
            Aruba (AWG ƒ)
          </option>
          <option value="AC" className="text-[color:#000]">
            Ascension Island (SHP £)
          </option>
          <option value="AU" className="text-[color:#000]">
            Australia (AUD $)
          </option>
          <option value="AT" className="text-[color:#000]">
            Austria (EUR €)
          </option>
          <option value="AZ" className="text-[color:#000]">
            Azerbaijan (AZN ₼)
          </option>
          <option value="BS" className="text-[color:#000]">
            Bahamas (BSD $)
          </option>
          <option value="BH" className="text-[color:#000]">
            Bahrain (USD $)
          </option>
          <option value="BD" className="text-[color:#000]">
            Bangladesh (BDT ৳)
          </option>
          <option value="BB" className="text-[color:#000]">
            Barbados (BBD $)
          </option>
          <option value="BY" className="text-[color:#000]">
            Belarus (USD $)
          </option>
          <option value="BE" className="text-[color:#000]">
            Belgium (EUR €)
          </option>
          <option value="BZ" className="text-[color:#000]">
            Belize (BZD $)
          </option>
          <option value="BJ" className="text-[color:#000]">
            Benin (XOF Fr)
          </option>
          <option value="BM" className="text-[color:#000]">
            Bermuda (USD $)
          </option>
          <option value="BT" className="text-[color:#000]">
            Bhutan (USD $)
          </option>
          <option value="BO" className="text-[color:#000]">
            Bolivia (BOB Bs.)
          </option>
          <option value="BA" className="text-[color:#000]">
            {"Bosnia & Herzegovina (BAM КМ)"}
          </option>
          <option value="BW" className="text-[color:#000]">
            Botswana (BWP P)
          </option>
          <option value="BR" className="text-[color:#000]">
            Brazil (USD $)
          </option>
          <option value="IO" className="text-[color:#000]">
            British Indian Ocean Territory (USD $)
          </option>
          <option value="VG" className="text-[color:#000]">
            British Virgin Islands (USD $)
          </option>
          <option value="BN" className="text-[color:#000]">
            Brunei (BND $)
          </option>
          <option value="BG" className="text-[color:#000]">
            Bulgaria (EUR €)
          </option>
          <option value="BF" className="text-[color:#000]">
            Burkina Faso (XOF Fr)
          </option>
          <option value="BI" className="text-[color:#000]">
            Burundi (BIF Fr)
          </option>
          <option value="KH" className="text-[color:#000]">
            Cambodia (KHR ៛)
          </option>
          <option value="CM" className="text-[color:#000]">
            Cameroon (XAF CFA)
          </option>
          <option value="CA" className="text-[color:#000]">
            Canada (CAD $)
          </option>
          <option value="CV" className="text-[color:#000]">
            Cape Verde (CVE $)
          </option>
          <option value="BQ" className="text-[color:#000]">
            Caribbean Netherlands (USD $)
          </option>
          <option value="KY" className="text-[color:#000]">
            Cayman Islands (KYD $)
          </option>
          <option value="CF" className="text-[color:#000]">
            Central African Republic (XAF CFA)
          </option>
          <option value="TD" className="text-[color:#000]">
            Chad (XAF CFA)
          </option>
          <option value="CL" className="text-[color:#000]">
            Chile (USD $)
          </option>
          <option value="CN" className="text-[color:#000]">
            China (CNY ¥)
          </option>
          <option value="CX" className="text-[color:#000]">
            Christmas Island (AUD $)
          </option>
          <option value="CC" className="text-[color:#000]">
            Cocos (Keeling) Islands (AUD $)
          </option>
          <option value="CO" className="text-[color:#000]">
            Colombia (USD $)
          </option>
          <option value="KM" className="text-[color:#000]">
            Comoros (KMF Fr)
          </option>
          <option value="CG" className="text-[color:#000]">
            Congo - Brazzaville (XAF CFA)
          </option>
          <option value="CD" className="text-[color:#000]">
            Congo - Kinshasa (CDF Fr)
          </option>
          <option value="CK" className="text-[color:#000]">
            Cook Islands (NZD $)
          </option>
          <option value="CR" className="text-[color:#000]">
            Costa Rica (CRC ₡)
          </option>
          <option value="CI" className="text-[color:#000]">
            Côte d’Ivoire (XOF Fr)
          </option>
          <option value="HR" className="text-[color:#000]">
            Croatia (EUR €)
          </option>
          <option value="CW" className="text-[color:#000]">
            Curaçao (ANG ƒ)
          </option>
          <option value="CY" className="text-[color:#000]">
            Cyprus (EUR €)
          </option>
          <option value="CZ" className="text-[color:#000]">
            Czechia (CZK Kč)
          </option>
          <option value="DK" className="text-[color:#000]">
            Denmark (DKK kr.)
          </option>
          <option value="DJ" className="text-[color:#000]">
            Djibouti (DJF Fdj)
          </option>
          <option value="DM" className="text-[color:#000]">
            Dominica (XCD $)
          </option>
          <option value="DO" className="text-[color:#000]">
            Dominican Republic (DOP $)
          </option>
          <option value="EC" className="text-[color:#000]">
            Ecuador (USD $)
          </option>
          <option value="EG" className="text-[color:#000]">
            Egypt (EGP ج.م)
          </option>
          <option value="SV" className="text-[color:#000]">
            El Salvador (USD $)
          </option>
          <option value="GQ" className="text-[color:#000]">
            Equatorial Guinea (XAF CFA)
          </option>
          <option value="ER" className="text-[color:#000]">
            Eritrea (USD $)
          </option>
          <option value="EE" className="text-[color:#000]">
            Estonia (EUR €)
          </option>
          <option value="SZ" className="text-[color:#000]">
            Eswatini (USD $)
          </option>
          <option value="ET" className="text-[color:#000]">
            Ethiopia (ETB Br)
          </option>
          <option value="FK" className="text-[color:#000]">
            Falkland Islands (FKP £)
          </option>
          <option value="FO" className="text-[color:#000]">
            Faroe Islands (DKK kr.)
          </option>
          <option value="FJ" className="text-[color:#000]">
            Fiji (FJD $)
          </option>
          <option value="FI" className="text-[color:#000]">
            Finland (EUR €)
          </option>
          <option value="FR" className="text-[color:#000]">
            France (EUR €)
          </option>
          <option value="GF" className="text-[color:#000]">
            French Guiana (EUR €)
          </option>
          <option value="PF" className="text-[color:#000]">
            French Polynesia (XPF Fr)
          </option>
          <option value="TF" className="text-[color:#000]">
            French Southern Territories (EUR €)
          </option>
          <option value="GA" className="text-[color:#000]">
            Gabon (XAF CFA)
          </option>
          <option value="GM" className="text-[color:#000]">
            Gambia (GMD D)
          </option>
          <option value="GE" className="text-[color:#000]">
            Georgia (USD $)
          </option>
          <option value="DE" className="text-[color:#000]">
            Germany (EUR €)
          </option>
          <option value="GH" className="text-[color:#000]">
            Ghana (USD $)
          </option>
          <option value="GI" className="text-[color:#000]">
            Gibraltar (GBP £)
          </option>
          <option value="GR" className="text-[color:#000]">
            Greece (EUR €)
          </option>
          <option value="GL" className="text-[color:#000]">
            Greenland (DKK kr.)
          </option>
          <option value="GD" className="text-[color:#000]">
            Grenada (XCD $)
          </option>
          <option value="GP" className="text-[color:#000]">
            Guadeloupe (EUR €)
          </option>
          <option value="GT" className="text-[color:#000]">
            Guatemala (GTQ Q)
          </option>
          <option value="GG" className="text-[color:#000]">
            Guernsey (GBP £)
          </option>
          <option value="GN" className="text-[color:#000]">
            Guinea (GNF Fr)
          </option>
          <option value="GW" className="text-[color:#000]">
            Guinea-Bissau (XOF Fr)
          </option>
          <option value="GY" className="text-[color:#000]">
            Guyana (GYD $)
          </option>
          <option value="HT" className="text-[color:#000]">
            Haiti (USD $)
          </option>
          <option value="HN" className="text-[color:#000]">
            Honduras (HNL L)
          </option>
          <option value="HK" className="text-[color:#000]">
            Hong Kong SAR (HKD $)
          </option>
          <option value="HU" className="text-[color:#000]">
            Hungary (HUF Ft)
          </option>
          <option value="IS" className="text-[color:#000]">
            Iceland (ISK kr)
          </option>
          <option value="IN" className="text-[color:#000]">
            India (INR ₹)
          </option>
          <option value="ID" className="text-[color:#000]">
            Indonesia (IDR Rp)
          </option>
          <option value="IQ" className="text-[color:#000]">
            Iraq (USD $)
          </option>
          <option value="IE" className="text-[color:#000]">
            Ireland (EUR €)
          </option>
          <option value="IM" className="text-[color:#000]">
            Isle of Man (GBP £)
          </option>
          <option value="IL" className="text-[color:#000]">
            Israel (ILS ₪)
          </option>
          <option value="IT" className="text-[color:#000]">
            Italy (EUR €)
          </option>
          <option value="JM" className="text-[color:#000]">
            Jamaica (JMD $)
          </option>
          <option value="JP" className="text-[color:#000]">
            Japan (JPY ¥)
          </option>
          <option value="JE" className="text-[color:#000]">
            Jersey (USD $)
          </option>
          <option value="JO" className="text-[color:#000]">
            Jordan (USD $)
          </option>
          <option value="KZ" className="text-[color:#000]">
            Kazakhstan (KZT ₸)
          </option>
          <option value="KE" className="text-[color:#000]">
            Kenya (KES KSh)
          </option>
          <option value="KI" className="text-[color:#000]">
            Kiribati (USD $)
          </option>
          <option value="XK" className="text-[color:#000]">
            Kosovo (EUR €)
          </option>
          <option value="KW" className="text-[color:#000]">
            Kuwait (USD $)
          </option>
          <option value="KG" className="text-[color:#000]">
            Kyrgyzstan (KGS som)
          </option>
          <option value="LA" className="text-[color:#000]">
            Laos (LAK ₭)
          </option>
          <option value="LV" className="text-[color:#000]">
            Latvia (EUR €)
          </option>
          <option value="LB" className="text-[color:#000]">
            Lebanon (LBP ل.ل)
          </option>
          <option value="LS" className="text-[color:#000]">
            Lesotho (USD $)
          </option>
          <option value="LR" className="text-[color:#000]">
            Liberia (USD $)
          </option>
          <option value="LY" className="text-[color:#000]">
            Libya (USD $)
          </option>
          <option value="LI" className="text-[color:#000]">
            Liechtenstein (CHF CHF)
          </option>
          <option value="LT" className="text-[color:#000]">
            Lithuania (EUR €)
          </option>
          <option value="LU" className="text-[color:#000]">
            Luxembourg (EUR €)
          </option>
          <option value="MO" className="text-[color:#000]">
            Macao SAR (MOP P)
          </option>
          <option value="MG" className="text-[color:#000]">
            Madagascar (USD $)
          </option>
          <option value="MW" className="text-[color:#000]">
            Malawi (MWK MK)
          </option>
          <option value="MY" className="text-[color:#000]">
            Malaysia (MYR RM)
          </option>
          <option value="MV" className="text-[color:#000]">
            Maldives (MVR MVR)
          </option>
          <option value="ML" className="text-[color:#000]">
            Mali (XOF Fr)
          </option>
          <option value="MT" className="text-[color:#000]">
            Malta (EUR €)
          </option>
          <option value="MQ" className="text-[color:#000]">
            Martinique (EUR €)
          </option>
          <option value="MR" className="text-[color:#000]">
            Mauritania (USD $)
          </option>
          <option value="MU" className="text-[color:#000]">
            Mauritius (MUR ₨)
          </option>
          <option value="YT" className="text-[color:#000]">
            Mayotte (EUR €)
          </option>
          <option value="MX" className="text-[color:#000]">
            Mexico (USD $)
          </option>
          <option value="MD" className="text-[color:#000]">
            Moldova (MDL L)
          </option>
          <option value="MC" className="text-[color:#000]">
            Monaco (EUR €)
          </option>
          <option value="MN" className="text-[color:#000]">
            Mongolia (MNT ₮)
          </option>
          <option value="ME" className="text-[color:#000]">
            Montenegro (EUR €)
          </option>
          <option value="MS" className="text-[color:#000]">
            Montserrat (XCD $)
          </option>
          <option value="MA" className="text-[color:#000]">
            Morocco (MAD د.م.)
          </option>
          <option value="MZ" className="text-[color:#000]">
            Mozambique (USD $)
          </option>
          <option value="MM" className="text-[color:#000]">
            Myanmar (Burma) (MMK K)
          </option>
          <option value="NA" className="text-[color:#000]">
            Namibia (USD $)
          </option>
          <option value="NR" className="text-[color:#000]">
            Nauru (AUD $)
          </option>
          <option value="NP" className="text-[color:#000]">
            Nepal (NPR Rs.)
          </option>
          <option value="NL" className="text-[color:#000]">
            Netherlands (EUR €)
          </option>
          <option value="NC" className="text-[color:#000]">
            New Caledonia (XPF Fr)
          </option>
          <option value="NZ" className="text-[color:#000]">
            New Zealand (NZD $)
          </option>
          <option value="NI" className="text-[color:#000]">
            Nicaragua (NIO C$)
          </option>
          <option value="NE" className="text-[color:#000]">
            Niger (XOF Fr)
          </option>
          <option value="NG" className="text-[color:#000]">
            Nigeria (NGN ₦)
          </option>
          <option value="NU" className="text-[color:#000]">
            Niue (NZD $)
          </option>
          <option value="NF" className="text-[color:#000]">
            Norfolk Island (AUD $)
          </option>
          <option value="MK" className="text-[color:#000]">
            North Macedonia (MKD ден)
          </option>
          <option value="NO" className="text-[color:#000]">
            Norway (USD $)
          </option>
          <option value="OM" className="text-[color:#000]">
            Oman (USD $)
          </option>
          <option value="PK" className="text-[color:#000]">
            Pakistan (PKR ₨)
          </option>
          <option value="PS" className="text-[color:#000]">
            Palestinian Territories (ILS ₪)
          </option>
          <option value="PA" className="text-[color:#000]">
            Panama (USD $)
          </option>
          <option value="PG" className="text-[color:#000]">
            Papua New Guinea (PGK K)
          </option>
          <option value="PY" className="text-[color:#000]">
            Paraguay (PYG ₲)
          </option>
          <option value="PE" className="text-[color:#000]">
            Peru (PEN S/)
          </option>
          <option value="PH" className="text-[color:#000]">
            Philippines (PHP ₱)
          </option>
          <option value="PN" className="text-[color:#000]">
            Pitcairn Islands (NZD $)
          </option>
          <option value="PL" className="text-[color:#000]">
            Poland (PLN zł)
          </option>
          <option value="PT" className="text-[color:#000]">
            Portugal (EUR €)
          </option>
          <option value="QA" className="text-[color:#000]">
            Qatar (QAR ر.ق)
          </option>
          <option value="RE" className="text-[color:#000]">
            Réunion (EUR €)
          </option>
          <option value="RO" className="text-[color:#000]">
            Romania (RON Lei)
          </option>
          <option value="RU" className="text-[color:#000]">
            Russia (USD $)
          </option>
          <option value="RW" className="text-[color:#000]">
            Rwanda (RWF FRw)
          </option>
          <option value="WS" className="text-[color:#000]">
            Samoa (WST T)
          </option>
          <option value="SM" className="text-[color:#000]">
            San Marino (EUR €)
          </option>
          <option value="ST" className="text-[color:#000]">
            {"São Tomé & Príncipe (STD Db)"}
          </option>
          <option value="SA" className="text-[color:#000]">
            Saudi Arabia (SAR ر.س)
          </option>
          <option value="SN" className="text-[color:#000]">
            Senegal (XOF Fr)
          </option>
          <option value="RS" className="text-[color:#000]">
            Serbia (RSD РСД)
          </option>
          <option value="SC" className="text-[color:#000]">
            Seychelles (USD $)
          </option>
          <option value="SL" className="text-[color:#000]">
            Sierra Leone (SLL Le)
          </option>
          <option value="SG" className="text-[color:#000]">
            Singapore (SGD $)
          </option>
          <option value="SX" className="text-[color:#000]">
            Sint Maarten (ANG ƒ)
          </option>
          <option value="SK" className="text-[color:#000]">
            Slovakia (EUR €)
          </option>
          <option value="SI" className="text-[color:#000]">
            Slovenia (EUR €)
          </option>
          <option value="SB" className="text-[color:#000]">
            Solomon Islands (SBD $)
          </option>
          <option value="SO" className="text-[color:#000]">
            Somalia (USD $)
          </option>
          <option value="ZA" className="text-[color:#000]">
            South Africa (USD $)
          </option>
          <option value="GS" className="text-[color:#000]">
            {"South Georgia & South Sandwich Islands (GBP £)"}
          </option>
          <option value="KR" className="text-[color:#000]">
            South Korea (KRW ₩)
          </option>
          <option value="SS" className="text-[color:#000]">
            South Sudan (USD $)
          </option>
          <option value="ES" className="text-[color:#000]">
            Spain (EUR €)
          </option>
          <option value="LK" className="text-[color:#000]">
            Sri Lanka (LKR ₨)
          </option>
          <option value="BL" className="text-[color:#000]">
            St. Barthélemy (EUR €)
          </option>
          <option value="SH" className="text-[color:#000]">
            St. Helena (SHP £)
          </option>
          <option value="KN" className="text-[color:#000]">
            {"St. Kitts & Nevis (XCD $)"}
          </option>
          <option value="LC" className="text-[color:#000]">
            St. Lucia (XCD $)
          </option>
          <option value="MF" className="text-[color:#000]">
            St. Martin (EUR €)
          </option>
          <option value="PM" className="text-[color:#000]">
            {"St. Pierre & Miquelon (EUR €)"}
          </option>
          <option value="VC" className="text-[color:#000]">
            {"St. Vincent & Grenadines (XCD $)"}
          </option>
          <option value="SD" className="text-[color:#000]">
            Sudan (USD $)
          </option>
          <option value="SR" className="text-[color:#000]">
            Suriname (USD $)
          </option>
          <option value="SJ" className="text-[color:#000]">
            {"Svalbard & Jan Mayen (USD $)"}
          </option>
          <option value="SE" className="text-[color:#000]">
            Sweden (SEK kr)
          </option>
          <option value="CH" className="text-[color:#000]">
            Switzerland (CHF CHF)
          </option>
          <option value="TW" className="text-[color:#000]">
            Taiwan (TWD $)
          </option>
          <option value="TJ" className="text-[color:#000]">
            Tajikistan (TJS ЅМ)
          </option>
          <option value="TZ" className="text-[color:#000]">
            Tanzania (TZS Sh)
          </option>
          <option value="TH" className="text-[color:#000]">
            Thailand (THB ฿)
          </option>
          <option value="TL" className="text-[color:#000]">
            Timor-Leste (USD $)
          </option>
          <option value="TG" className="text-[color:#000]">
            Togo (XOF Fr)
          </option>
          <option value="TK" className="text-[color:#000]">
            Tokelau (NZD $)
          </option>
          <option value="TO" className="text-[color:#000]">
            Tonga (TOP T$)
          </option>
          <option value="TT" className="text-[color:#000]">
            {"Trinidad & Tobago (TTD $)"}
          </option>
          <option value="TA" className="text-[color:#000]">
            Tristan da Cunha (GBP £)
          </option>
          <option value="TN" className="text-[color:#000]">
            Tunisia (USD $)
          </option>
          <option value="TR" className="text-[color:#000]">
            Türkiye (USD $)
          </option>
          <option value="TM" className="text-[color:#000]">
            Turkmenistan (USD $)
          </option>
          <option value="TC" className="text-[color:#000]">
            {"Turks & Caicos Islands (USD $)"}
          </option>
          <option value="TV" className="text-[color:#000]">
            Tuvalu (AUD $)
          </option>
          <option value="UM" className="text-[color:#000]">
            U.S. Outlying Islands (USD $)
          </option>
          <option value="UG" className="text-[color:#000]">
            Uganda (UGX USh)
          </option>
          <option value="UA" className="text-[color:#000]">
            Ukraine (UAH ₴)
          </option>
          <option value="AE" className="text-[color:#000]">
            United Arab Emirates (AED د.إ)
          </option>
          <option value="GB" className="text-[color:#000]">
            United Kingdom (GBP £)
          </option>
          <option value="US" className="text-[color:#000]">
            United States (USD $)
          </option>
          <option value="UY" className="text-[color:#000]">
            Uruguay (UYU $U)
          </option>
          <option value="UZ" className="text-[color:#000]">
            Uzbekistan (UZS so'm)
          </option>
          <option value="VU" className="text-[color:#000]">
            Vanuatu (VUV Vt)
          </option>
          <option value="VA" className="text-[color:#000]">
            Vatican City (EUR €)
          </option>
          <option value="VE" className="text-[color:#000]">
            Venezuela (USD $)
          </option>
          <option value="VN" className="text-[color:#000]">
            Vietnam (VND ₫)
          </option>
          <option value="WF" className="text-[color:#000]">
            {"Wallis & Futuna (XPF Fr)"}
          </option>
          <option value="EH" className="text-[color:#000]">
            Western Sahara (MAD د.م.)
          </option>
          <option value="YE" className="text-[color:#000]">
            Yemen (YER ﷼)
          </option>
          <option value="ZM" className="text-[color:#000]">
            Zambia (USD $)
          </option>
          <option value="ZW" className="text-[color:#000]">
            Zimbabwe (USD $)
          </option>
        </select>
        <div className="select-arrow hidden absolute top-[50%] right-3 mt-[-3.5px] pointer-events-none leading-[0] max-[768px]:top-[60%]! max-[768px]:right-[35px]! max-[768px]:mt-0!">
          <GraphicIcon10 />
        </div>
      </div>
    </form>
  );
}
