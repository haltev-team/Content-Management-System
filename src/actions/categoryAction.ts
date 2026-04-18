"use server";

import { prisma } from "../lib/prisma";

export type CategoryCreateInput = {
  name: string;
  slug: string;
  description?: string;
  icon_url?: string;
  sort_order?: number;
};

export type CategoryUpdateInput = Partial<CategoryCreateInput>;

export async function getCategories() {
  return prisma.category.findMany({
    include: { programs: { where: { is_published: true }, select: { id: true } } },
    orderBy: { sort_order: "asc" },
  });
}

export async function getCategoryById(id: number) {
  return prisma.category.findUnique({
    where: { id },
    include: { programs: true },
  });
}

export async function getCategoryBySlug(slug: string) {
  return prisma.category.findUnique({
    where: { slug },
    include: { programs: { where: { is_published: true } } },
  });
}

export async function createCategory(data: CategoryCreateInput) {
  return prisma.category.create({ data });
}

export async function updateCategory(id: number, data: CategoryUpdateInput) {
  return prisma.category.update({
    where: { id },
    data: { ...data, updated_at: new Date() },
  });
}

export async function deleteCategory(id: number) {
  return prisma.category.delete({ where: { id } });
}
