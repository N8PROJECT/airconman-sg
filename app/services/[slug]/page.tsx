import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "../../../data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  return service ? { title: `${service.title} | Airconman SG`, description: service.summary } : {};
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  if (!service) notFound();
  return <main className="shell section detail">
    <Link href="/services">All aircon services</Link>
    <h1>{service.title}</h1><p>{service.summary}</p>
    <Image src={service.image} alt="" sizes="(max-width: 695px) 92vw, 640px" />
    <Link className="pill dark" href="/#contact">Contact Airconman SG</Link>
  </main>;
}
