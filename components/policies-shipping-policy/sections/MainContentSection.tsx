export default function MainContentSection() {
  return (
    <div role="main" id="main-content" className="flex grow shrink basis-[0%] flex-col">
      <div className="shopify-policy__container py-0 px-[12.5px] my-0 mx-auto max-w-full min-[768px]:py-0 min-[768px]:px-10 min-[1068px]:max-w-285">
        <div className="shopify-policy__title py-7.5 px-0 text-center min-h-62.5 flex items-center justify-center min-[768px]:p-15">
          <h1>Shipping policy</h1>
        </div>
        <div className="shopify-policy__body">
          <div className="rte mb-10 min-[768px]:mb-15">
            <h2>
              <b>Domestic Shipping</b>
            </h2>
            <p dir="ltr">
              <span>
                Once your order is placed, our fulfillment team prepares it for carrier pickup within 1-2 business days.
                During peak seasons or high-volume periods, this timeframe may be longer.
              </span>
              <b />
            </p>
            <p dir="ltr">
              <span>
                {
                  "Once your order is ready for pick-up, you will receive an email confirmation with your tracking link. The shipping time begins once the carrier has picked up the package as reflected on the tracking! Keep in mind, we don’t fulfill or ship orders on weekends or U.S. holidays. "
                }
              </span>
              <b />
            </p>
            <p dir="ltr">
              <span>
                Just a heads-up: our fulfillment time applies to orders with Express and Expedited shipping as well, and
                things can take a little longer during holidays or big sales.
              </span>
            </p>
            <p dir="ltr">Pre-order/backorder items will ship as they become available.</p>
            <p>
              <b>Standard</b>,<span> </span>
              <b>Rush</b>, and
              <span> </span>
              <b>Next Business Day</b>
              <span> </span>
              packages are sent via US Postal Service or UPS, depending on the shipping address and package size. Most
              orders up to two pairs of shoes or one boot ship via US Postal Service. Most larger orders ship via UPS.
              When shipping to a PO Box, APO/FPO or US Territory, packages are sent via US Postal Service Priority Mail.
              Shipments to Alaska, Hawaii, U.S. Territories and APO/FPO addresses will take additional time.
            </p>
            <h3 className="mt-7.5">Standard Delivery FREE</h3>
            <p>
              Free standard shipping for all continental U.S. orders for the orders over $50. Standard Shipping transit
              times are usually 2-4 days for the East Coast, 3-8 days for the West Coast*. Shipments to Alaska, Hawaii,
              US Territories and APO/FPO addresses take additional time. Pre-order/backorder items will ship as they
              become available.
            </p>
            <h3 className="mt-7.5">Expedited Delivery</h3>
            <p>
              Packages arrive within 2-3 business days, provided order is placed before 1 PM (ET). Not available for
              items shipping to PO Boxes, U.S. Territories and APO/FPO addresses. Pre-order/backorder items will ship as
              they become available.
            </p>
            <h3 className="mt-7.5">Next Business Day Delivery*</h3>
            <p>
              Packages arrive within 1 business day, provided order is placed before 1 PM (ET). Not available for items
              shipping to PO Boxes, U.S. Territories and APO/FPO addresses. Pre-order/backorder items will ship as they
              become available.
            </p>
            <h3 className="mt-7.5">{"Sales Tax, VAT, GST (US & Canada)"}</h3>
            <p>
              Orders shipping to FL will be charged sales tax. GST of 5% will be added to all orders shipping to Canada.
            </p>
            <h2 className="mt-7.5">
              <b>{"Order Cancellations & Edits"}</b>
            </h2>
            <p dir="ltr">
              <span>
                Cancellations are not guaranteed but can be requested if the order has not yet been processed.
              </span>
              <b />
            </p>
            <p dir="ltr">
              <span>
                We are unable to make edits to orders other than changing the shipping address. Please note we can
                request to change the shipping address if the order has not yet been processed, but this is not
                guaranteed.
              </span>
              <b />
            </p>
            <p dir="ltr">
              <span>
                For any requests to cancel or change an order, please contact our customer service team as soon as
                possible.
              </span>
            </p>
            <h2 className="mt-7.5">
              <b>International Shipping</b>
            </h2>
            <p>
              International Shipments are shipped via FedEx, UPS, or DHL depending on destination. Delivery times vary
              depending on the destination country, but 5-10 business days is typical. Shipping rates shown on the
              website do not include local duties or taxes, except when shipping to Canada in which case duties are
              included.
            </p>
            <h3 className="mt-7.5">International Shipping Rates</h3>
            <p>
              {
                "International shipping rates will be a flat fee of $59. GST of 5% will be added to all orders shipping to Canada. Prices & shipping rates to do not include duties or import taxes. Please determine locally what charges may apply as they will be collected by the appropriate local authority."
              }
            </p>
            <h3 className="mt-7.5">Expedited International Delivery</h3>
            <p>
              Prices for Expedited International Deliver vary depending on the destination. Packages arrive within 7
              business days, provided order is placed before 1 PM (ET). Not available for items shipping to PO Boxes and
              APO/FPO addresses. Pre-order/backorder items will ship as they become available.
            </p>
            <h3 className="mt-7.5">{"Duties & Import Taxes (Outside of the US & Canada)"}</h3>
            <p>
              {
                "Prices & shipping rates to do not include duties or import taxes. Please determine locally what charges may apply as they will be collected by the appropriate local authority."
              }
              <br />
              <br />
              <b>Exceptions:</b>
              <span> </span>
              CANADA - Shipments to CANADA do not pay duties, only GST as appropriate.
            </p>
            <h3 className="mt-7.5">Sales Tax, VAT, GST (Canada)</h3>
            <p>GST of 5% will be added to all orders shipping to Canada.</p>
            <p>
              Questions? Please e-mail us at
              <span> </span>
              <a href="mailto:info@acemarks.com" className="underline [text-underline-offset:3px]">
                info@acemarks.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
