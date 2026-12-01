import { Link } from "react-router-dom";
import Page from "../components/Page.jsx";
import PageHeader from "../components/PageHeader.jsx";

export default function Terms() {
  return (
    <Page pageKey="terms">
      <PageHeader title="Terms and house rules" />
      <section className="section section--white">
        <div className="container prose" style={{ maxWidth: "48rem" }}>
          <p>Charles Hope Coworking Space is operated by CHARLES HOPE SA (PTY) LTD.</p>
          <p>
            A message on WhatsApp, a phone call, an email or a request sent through this site is an enquiry, not a completed booking. A booking is confirmed when we write back to agree the dates, the rate and how to pay.
          </p>
          <p>
            By sending an enquiry you agree that we may contact you about your request and store your details for that purpose, in line with the <Link className="link" to="/privacy">privacy notice</Link> on this site.
          </p>
          <p>Please use the workspace with care. If you visit the Charles Hope hotel or Noah, across the road, follow their rules on access, noise and visitors.</p>
          <p>Tenants and members may book the boardroom for a maximum of one hour per company in every 4-hour cycle, at no extra charge. Book a time slot on WhatsApp at +27 68 947 8807. Exclusive use for longer than an hour is a paid booking: R1,500 for four hours or R4,000 for a full day, incl. VAT. The full day includes standard filter coffee and rooibos tea. Other coffees and drinks use the existing drinks packages.</p>
        </div>
      </section>
    </Page>
  );
}
