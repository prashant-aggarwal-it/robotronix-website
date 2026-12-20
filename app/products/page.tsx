import { Catalogue } from "@/components/products/Catalogue";
import { collections } from "@/data/products";

export const metadata = {
  title: "STEM Kits for Kids",
  alternates: { canonical: "/products" },
};
export default function Products() {
  return <Catalogue groups={collections} />;
}
