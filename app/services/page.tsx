import Link from "next/link";
import { services } from "../../data/site";

export const metadata = { title: "Aircon Services | Airconman SG" };

export default function ServicesPage() {
  return <main className="shell section detail">
    <Link href="/#services">Back to Airconman SG</Link>
    <h1>Aircon servicing and installation</h1>
    <ul>{services.map(service => <li key={service.slug}><h2><Link href={`/services/${service.slug}`}>{service.title}</Link></h2><p>{service.summary}</p></li>)}</ul>
  </main>;
}
