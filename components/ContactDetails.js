import { textFor } from "@/lib/i18n";
import Hours from "@/components/Hours";
import { BUSINESS } from "@/lib/business";

const TEXT = {
  id: { service: "Admin layanan usaha", register: "Admin investor & membership", email: "Email", address: "Alamat kantor", hours: "Jam operasional" },
  en: { service: "Service admins", register: "Investor & membership admins", email: "Email", address: "Office address", hours: "Opening hours" },
};

// buttons instead of visible numbers (client request)
const Numbers = ({ list }) => (
  <div className="admin-btns">
    {list.map(([number], i) => (
      <a key={number} href={`https://wa.me/${number}`} target="_blank" rel="noopener noreferrer">
        Admin KPR {i + 1}
      </a>
    ))}
  </div>
);

export default function ContactDetails({ lang }) {
  const t = TEXT[lang] ?? textFor(lang).contactDetails;

  return (
    <dl className="legal">
      <div>
        <dt>{t.service}</dt>
        <dd><Numbers list={BUSINESS.serviceAdmins} /></dd>
      </div>
      <div>
        <dt>{t.register}</dt>
        <dd><Numbers list={BUSINESS.registrationAdmins} /></dd>
      </div>
      <div>
        <dt>{t.email}</dt>
        <dd>
          <a className="cu break-all" href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
        </dd>
      </div>
      <div>
        <dt>Instagram</dt>
        <dd>
          <a className="cu" href={`https://www.instagram.com/${BUSINESS.instagram}/`} target="_blank" rel="noopener noreferrer">
            @{BUSINESS.instagram}
          </a>
        </dd>
      </div>
      <div>
        <dt>{t.address}</dt>
        <dd>{BUSINESS.streetAddress}</dd>
      </div>
      <div>
        <dt>{t.hours}</dt>
        <dd><Hours lang={lang} className="hours" /></dd>
      </div>
    </dl>
  );
}
