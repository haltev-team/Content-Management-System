"use server";

import { prisma } from "../lib/prisma";

export type PartnerCreateInput = {
  name: string;
  logo_url?: string;
  website_url?: string;
  sort_order?: number;
  is_active?: boolean;
};

export type PartnerUpdateInput = Partial<PartnerCreateInput>;

export async function getPartners(activeOnly = false) {
  return prisma.partner.findMany({
    where: activeOnly ? { is_active: true } : undefined,
    orderBy: { sort_order: "asc" },
  });
}

export async function getPartnerById(id: number) {
  return prisma.partner.findUnique({ where: { id } });
}

export async function createPartner(data: PartnerCreateInput) {
  return prisma.partner.create({ data });
}

export async function updatePartner(id: number, data: PartnerUpdateInput) {
  return prisma.partner.update({ where: { id }, data });
}

export async function deletePartner(id: number) {
  return prisma.partner.delete({ where: { id } });
}
