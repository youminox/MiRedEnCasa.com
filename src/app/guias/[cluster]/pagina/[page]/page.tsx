import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView, { PAGE_SIZE } from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export function generateStaticParams() {
  const params: Array<{ cluster: string; page: string }> = [];
  for (const c of CLUSTERS) {
    params.push({ cluster: c.id, page: "2" });
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster: clusterId, page } = await params;
  const cluster = CLUSTERS.find((c) => c.id === clusterId);
  const pageNum = Number(page);
  if (!cluster || !Number.isInteger(pageNum) || pageNum < 2) return {};

  return {
    title: `${cluster.name} — Página ${pageNum} | ${SITE_DOMAIN}`,
    description: `${cluster.description} (Página ${pageNum}).`,
    alternates: { canonical: `${SITE_URL}/guias/${cluster.id}/pagina/${pageNum}/` },
    robots: { index: true, follow: true },
  };
}

export default async function ClusterHubPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster: clusterId, page } = await params;
  const cluster = CLUSTERS.find((c) => c.id === clusterId);
  const pageNum = Number(page);
  if (!cluster || !Number.isInteger(pageNum) || pageNum < 2) notFound();

  const articles = getPublishedArticlesByCluster(cluster.id);
  const totalPages = Math.max(1, Math.ceil(articles.length / PAGE_SIZE));
  if (pageNum > totalPages) notFound();

  return (
    <ClusterHubView
      cluster={cluster}
      articles={articles}
      currentPage={pageNum}
      totalPages={totalPages}
    />
  );
}
