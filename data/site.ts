import cleaning from "../public/images/cleaning.png";
import chemical from "../public/images/chemical.png";
import gas from "../public/images/gas.png";
import installation from "../public/images/installation.png";

export const company = {
  name: "Airconman SG",
  headline: "Trusted Aircon Servicing & Installation in Singapore with 15+ Years Experience",
  description: "Islandwide general servicing, chemical overhaul, troubleshooting, and System 2/3/4 installation backed by a 90-day warranty and zero hidden costs.",
  phone: { display: "+65 8505 9699", e164: "+6585059699" },
  address: "531A Upper Cross Street, #04-98 Hong Lim Complex, Singapore 051531",
  hours: "Daily, 8:30 AM – 10:00 PM",
  experience: "15+",
  warranty: "90-day",
  rating: "4.9",
  reviewCount: "610+",
  review: "The technician that serviced my aircon is really professional and thorough—by far the most detailed clean I encountered.",
};

export const services = [
  {
    slug: "general-aircon-cleaning",
    title: "General Aircon Cleaning",
    image: cleaning,
    summary: "Routine servicing to clear dust from filters and keep your indoor units running smoothly.",
  },
  {
    slug: "chemical-overhaul-wash",
    title: "Chemical & Overhaul Wash",
    image: chemical,
    summary: "Deep cleaning for units with stubborn buildup, weak airflow or persistent odours.",
  },
  {
    slug: "gas-top-up-troubleshooting",
    title: "Gas Top-Up & Troubleshooting",
    image: gas,
    summary: "Find out why your aircon is leaking or losing cooling power, with a refrigerant top-up when needed.",
  },
  {
    slug: "new-aircon-installation",
    title: "New Aircon Installation",
    image: installation,
    summary: "Choose and install a System 2, 3 or 4 setup for your home or business.",
  },
] as const;
