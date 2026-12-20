import { notFound } from "next/navigation";
import { Catalogue, KitDetail } from "@/components/products/Catalogue";
import { productPages } from "@/data/products";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return productPages.map(({ slug }) => ({ slug }));
}
async function findPage({ params }: Props) {
  const { slug } = await params;
  return productPages.find((page) => page.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const page = await findPage(props);
  const title = page.name + " | Robotronix™";
  const description =
    "intro" in page
      ? page.intro
      : "Explore " + page.name + " for home and classroom projects.";
  const url = "/products/" + page.slug;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images: ["/brand/robotronix-social.png"],
    },
    twitter: {
      title,
      description,
      card: "summary_large_image" as const,
      images: ["/brand/robotronix-social.png"],
    },
  };
}
export default async function ProductPage(props: Props) {
  const page = await findPage(props);
  return "items" in page ? (
    <Catalogue groups={[page]} single />
  ) : (
    <KitDetail kit={page} />
  );
}
