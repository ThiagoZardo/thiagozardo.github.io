import LocalePage, { generateMetadata as localizedMetadata } from "./[locale]/page";

const portuguese = { params: Promise.resolve({ locale: "pt" }) };

export function generateMetadata() {
  return localizedMetadata(portuguese);
}

export default function Home() {
  return LocalePage(portuguese);
}
