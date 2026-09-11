import { redirect } from "next/navigation";

type BookDemoPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function BookDemoPage({ searchParams }: BookDemoPageProps) {
  const incoming = searchParams ? await searchParams : {};
  const params = new URLSearchParams();

  params.set("source", first(incoming.source) || "book-demo-route");
  params.set("audience", first(incoming.audience) || "Parent / Guardian");
  params.set("intent", first(incoming.intent) || first(incoming.inquiry) || "Book a free demo");
  params.set("cta", first(incoming.cta) || "Book a Free Demo");

  redirect(`/contact?${params.toString()}#enquiry`);
}
