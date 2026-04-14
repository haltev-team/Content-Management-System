import { notFound } from "next/navigation";

interface PageProps {
  params: {
    slug: string;
  };
}

export default async function SlugPage({ params }: PageProps) {
  const { slug } = await params;

  // Fetch slug data
  /*  
  const res = await fetch(`/api/slug/${slug}`, { cache: "no-store" });

  if (!res.ok) {
    notFound();
  }
*/
  //   const data = await res.json();

  return (
    <div>
      <h1>{slug}</h1>
    </div>
  );
}
