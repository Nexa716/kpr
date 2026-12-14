import { BUSINESS } from "@/lib/business";

const TEXT = {
  id: { service: "Admin layanan usaha", register: "Admin investor & membership (WhatsApp)", email: "Email", address: "Alamat kantor", hours: "Jam operasional" },
  en: { service: "Service admins", register: "Investor & membership admins (WhatsApp)", email: "Email", address: "Office address", hours: "Opening hours" },
};

const Numbers = ({ list }) =>
  list.map(([number, label]) => (
    <a key={number} className="cu block" href={`https://wa.me/${number}`} target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  ));

export default function ContactDetails({ lang }) {
  const t = TEXT[lang];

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
        <dt>{t.address}</dt>
        <dd>{BUSINESS.streetAddress}</dd>
      </div>
      <div>
        <dt>{t.hours}</dt>
        <dd className="whitespace-pre-line">{BUSINESS.openingHours[lang]}</dd>
      </div>
    </dl>
  );
}
