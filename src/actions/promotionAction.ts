"use server";

import { prisma } from "../lib/prisma";

export type PromotionCreateInput = {
  title: string;
  slug: string;
  description?: string;
  discount_type: "percentage" | "fixed";
  discount_value: number;
  banner_url?: string;
  start_date: Date;
  end_date: Date;
  is_active?: boolean;
};

export type PromotionUpdateInput = Partial<PromotionCreateInput>;

export async function getPromotions(activeOnly = false) {
  const now = new Date();
  return prisma.promotion.findMany({
    where: activeOnly
      ? { is_active: true, start_date: { lte: now }, end_date: { gte: now } }
      : undefined,
    include: { programs: { include: { program: { select: { id: true, title: true } } } } },
    orderBy: { start_date: "desc" },
  });
}

export async function getPromotionById(id: number) {
  return prisma.promotion.findUnique({
    where: { id },
    include: { programs: { include: { program: true } } },
  });
}

export async function getPromotionBySlug(slug: string) {
  return prisma.promotion.findUnique({
    where: { slug },
    include: { programs: { include: { program: true } } },
  });
}

export async function createPromotion(data: PromotionCreateInput) {
  return prisma.promotion.create({ data });
}

export async function updatePromotion(id: number, data: PromotionUpdateInput) {
  return prisma.promotion.update({ where: { id }, data });
}

export async function deletePromotion(id: number) {
  return prisma.promotion.delete({ where: { id } });
}

export async function assignPromotionToProgram(promotion_id: number, program_id: number) {
  return prisma.promotionProgram.create({ data: { promotion_id, program_id } });
}

export async function removePromotionFromProgram(promotion_id: number, program_id: number) {
  return prisma.promotionProgram.delete({
    where: { promotion_id_program_id: { promotion_id, program_id } },
  });
}
