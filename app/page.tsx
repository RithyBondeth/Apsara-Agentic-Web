import HomeView from "@/components/apsara/home-view";
import { getInitialLandingLocale } from "@/utils/functions/get-initial-landing-locale";

export default async function Home() {
  const initialLocale = await getInitialLandingLocale();

  return <HomeView initialLocale={initialLocale} />;
}
