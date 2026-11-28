import type { Metadata } from "next";
import "@fontsource-variable/inter";
import { company } from '../data/site';
import './globals.css';

export const metadata: Metadata = {
  title: "Airconman SG | Aircon Servicing & Installation in Singapore",
  description: company.description,

};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-SG"><body>{children}</body></html>;
}
