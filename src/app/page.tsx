import HomeProfile from "@/components/HomeProfile";
import { getStorefrontData } from "@/lib/data/storefront";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { store, pharmacist } = await getStorefrontData();

  return <HomeProfile store={store} pharmacist={pharmacist} />;
}
