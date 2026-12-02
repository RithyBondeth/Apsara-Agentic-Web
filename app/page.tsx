import LandingHome from "@/components/landing/landing-home";
import { getInitialLandingLocale } from "@/utils/functions/get-initial-landing-locale";
import "./home.css";

export default async function Home() {
  const initialLocale = await getInitialLandingLocale();

  return <LandingHome initialLocale={initialLocale} />;
}
