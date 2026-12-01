import Page from "../components/Page.jsx";
import PageHeader from "../components/PageHeader.jsx";
import DeskCalculator from "../components/DeskCalculator.jsx";
import WhatsAppButton from "../components/WhatsAppButton.jsx";
import Photo from "../components/Photo.jsx";
import { useLastQuote } from "../lib/quoteStore.js";

export default function HotelGuests() {
  const last = useLastQuote();
  const live = last && last.page === "Hotel guests" ? last : null;
  return (
    <Page pageKey="hotelGuests" stickyTemplate="hotel-guest">
      <PageHeader eyebrow="Hotel guests" title="For guests of the Charles Hope hotel">
        <p className="lead">
          If you are staying at the Charles Hope hotel, you can use Charles Hope Coworking Space at the hotel guest rate of R200, with access to the shared workspace, coffee, the glass meeting pod and the phone booths, except the Noah discount. The boardroom is not included as unlimited free use. Tenants and members may book the boardroom for a maximum of one hour per company in every 4-hour cycle, at no extra charge. Book a time slot on WhatsApp at +27 68 947 8807. Exclusive use for longer than an hour is a paid booking: R1,500 for four hours or R4,000 for a full day, incl. VAT. The full day includes standard filter coffee and rooibos tea. Other coffees and drinks use the existing drinks packages.
        </p>
      </PageHeader>

      <section className="section section--white" aria-labelledby="guest-rate">
        <div className="container split split--center">
          <div className="stack">
            <h2 className="h2" id="guest-rate">The guest rate</h2>
            <p>
              The hotel guest rate is R200 per day. Prices shown incl. VAT. Please book through WhatsApp or through the hotel desk, and bring your room confirmation when you arrive.
            </p>
            <div className="actions">
              <WhatsAppButton page="Hotel guests" template="hotel-guest" option={live?.summary} estimate={live?.total} label="Enquire as a hotel guest on WhatsApp" />
            </div>
          </div>
          <Photo id="space-lounge" tall />
        </div>
      </section>

      <section className="section section--light" aria-labelledby="hg-calc">
        <div className="container">
          <div className="section-head">
            <h2 className="h2" id="hg-calc">Work out your stay</h2>
          </div>
          <DeskCalculator variant="full" products={["hotel-guest"]} initial={{ product: "hotel-guest" }} />
        </div>
      </section>

      <section className="section section--white" aria-labelledby="hg-benefits">
        <div className="container split split--center">
          <Photo id="space-entrance" tall />
          <div className="stack">
            <h2 className="h2" id="hg-benefits">The hotel and Noah, across the road</h2>
            <p>Charles Hope is a 41-room boutique hotel at 78 Loop Street, and Noah is the restaurant across the road from the coworking space. Noah food and drinks can be brought over.</p>
            <p>
              Monthly tenants get a discount at Noah for client lunches, coffee and after-work drinks. The hotel guest cowork rate does not include the Noah discount. Ask us on WhatsApp for the current monthly-tenant discount.
            </p>
            <p>
              Corporate accommodation rates at Charles Hope are available for tenants, their clients and colleagues, or for you on a later stay. Ask us on WhatsApp for those rates.
            </p>
            <div className="actions">
              <WhatsAppButton page="Hotel guests" template="noah" label="Ask us on WhatsApp" />
            </div>
          </div>
        </div>
      </section>
    </Page>
  );
}
