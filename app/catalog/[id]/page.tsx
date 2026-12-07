import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getJewelryById } from "~/features/jewelry/index.server";
import { parsePositiveInt } from "~/shared/lib/params";
import { SITE_NAME, SITE_OG_IMAGE, SITE_URL } from "~/shared/config/site";
import { buildCloudinarySocialImageUrl } from "~/shared/lib/cloudinaryImageUrl";
import { createPageMetadata } from "~/shared/lib/seo";
import { JsonLd } from "~/shared/ui/JsonLd";
import { JewelryPage } from "~/_pages/catalog";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

function getValidJewelryId(id: string): number {
  const jewelryId = parsePositiveInt(id);

  if (jewelryId === null) {
    notFound();
  }

  return jewelryId;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const jewelryId = getValidJewelryId((await params).id);
  const jewelry = await getJewelryById(jewelryId);

  if (!jewelry) {
    return {
      title: "Jewelry not found",
      description: "The requested jewelry item could not be found.",
      robots: { index: false, follow: true },
    };
  }

  const socialImageUrl = buildCloudinarySocialImageUrl(jewelry.image);
  const image = socialImageUrl
    ? {
        url: socialImageUrl,
        width: SITE_OG_IMAGE.width,
        height: SITE_OG_IMAGE.height,
        alt: `${jewelry.name} — ${SITE_NAME}`,
        type: "image/jpeg",
      }
    : { url: jewelry.image, alt: jewelry.name };

  return createPageMetadata({
    title: jewelry.name,
    description: `${jewelry.name} — handcrafted ${jewelry.type} by ${SITE_NAME} for ${jewelry.price.toNumber().toFixed(2)} USD.`,
    path: `/catalog/${jewelry.id}`,
    image,
  });
}

export default async function ProductPage({ params }: ProductPageProps) {
  const jewelryId = getValidJewelryId((await params).id);
  const jewelry = await getJewelryById(jewelryId);

  if (!jewelry) {
    notFound();
  }

  const price = jewelry.price.toNumber();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: jewelry.name,
    image: [jewelry.image],
    description: `Handcrafted ${jewelry.type} by ${SITE_NAME}.`,
    category: jewelry.type,
    brand: { "@type": "Brand", name: SITE_NAME },
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/catalog/${jewelry.id}`,
      priceCurrency: "USD",
      price: price.toFixed(2),
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <JewelryPage jewelry={jewelry} />
    </>
  );
}
