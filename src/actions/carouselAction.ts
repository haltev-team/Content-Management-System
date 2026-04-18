"use server";

import { prisma } from "../lib/prisma";

export type CarouselItemCreateInput = {
  image_url: string;
  title?: string;
  subtitle?: string;
  url?: string;
  url_target?: "_self" | "_blank";
  sort_order?: number;
  is_active?: boolean;
  start_date?: Date;
  end_date?: Date;
};

export type CarouselItemUpdateInput = Partial<CarouselItemCreateInput>;

export async function getCarouselItems(activeOnly = false) {
  const now = new Date();
  return prisma.carouselItem.findMany({
    where: activeOnly
      ? {
          is_active: true,
          OR: [{ start_date: null }, { start_date: { lte: now } }],
          AND: [{ OR: [{ end_date: null }, { end_date: { gte: now } }] }],
        }
      : undefined,
    orderBy: { sort_order: "asc" },
  });
}

export async function getCarouselItemById(id: number) {
  return prisma.carouselItem.findUnique({ where: { id } });
}

export async function createCarouselItem(data: CarouselItemCreateInput) {
  return prisma.carouselItem.create({ data });
}

export async function updateCarouselItem(id: number, data: CarouselItemUpdateInput) {
  return prisma.carouselItem.update({
    where: { id },
    data: { ...data, updated_at: new Date() },
  });
}

export async function deleteCarouselItem(id: number) {
  return prisma.carouselItem.delete({ where: { id } });
}
