import catalog from "@/data/catalog.json";
import { LibraryClient, type CatalogData } from "@/components/LibraryClient";

export default function HomePage() {
  return <LibraryClient data={catalog as CatalogData} />;
}
