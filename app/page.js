import HomepageDiscovery from "@/components/home/HomepageDiscovery";
import { getHomepageDiscoveryData } from "@/lib/tmdb";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Beranda | MOVIEMETER",
  description: "Temukan film populer, segera tayang, top 10 mingguan, dan film bioskop di MOVIEMETER.",
};

export default async function HomePage() {
  const data = await getHomepageDiscoveryData();

  return <HomepageDiscovery data={data} />;
}
