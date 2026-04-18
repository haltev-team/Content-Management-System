"use server";

import { prisma } from "../lib/prisma";

export type PageCreateInput = {
  title: string;
  slug: string;
  content?: string;
  meta_title?: string;
  meta_description?: string;
  og_image_url?: string;
  is_published?: boolean;
};

export type PageUpdateInput = Partial<PageCreateInput>;

export async function getPages(publishedOnly = false) {
  return prisma.page.findMany({
    where: publishedOnly ? { is_published: true } : undefined,
    orderBy: { created_at: "desc" },
  });
}

export async function getPageById(id: number) {
  return prisma.page.findUnique({ where: { id } });
}

export async function getPageBySlug(slug: string) {
  return prisma.page.findUnique({ where: { slug } });
}

export async function createPage(data: PageCreateInput) {
  return prisma.page.create({ data });
}

export async function updatePage(id: number, data: PageUpdateInput) {
  const published_at =
    data.is_published ? new Date() : undefined;

  return prisma.page.update({
    where: { id },
    data: { ...data, ...(published_at && { published_at }), updated_at: new Date() },
  });
}

export async function deletePage(id: number) {
  return prisma.page.delete({ where: { id } });
}
