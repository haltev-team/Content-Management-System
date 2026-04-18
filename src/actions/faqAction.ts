"use server";

import { prisma } from "../lib/prisma";

export type FaqCreateInput = {
  question: string;
  answer: string;
  program_id?: number;
  sort_order?: number;
  is_published?: boolean;
};

export type FaqUpdateInput = Partial<FaqCreateInput>;

export async function getFaqs(program_id?: number) {
  return prisma.faq.findMany({
    where: {
      is_published: true,
      program_id: program_id ?? null,
    },
    orderBy: { sort_order: "asc" },
  });
}

export async function getAllFaqs() {
  return prisma.faq.findMany({
    include: { program: { select: { id: true, title: true } } },
    orderBy: { sort_order: "asc" },
  });
}

export async function getFaqById(id: number) {
  return prisma.faq.findUnique({
    where: { id },
    include: { program: true },
  });
}

export async function createFaq(data: FaqCreateInput) {
  return prisma.faq.create({ data });
}

export async function updateFaq(id: number, data: FaqUpdateInput) {
  return prisma.faq.update({ where: { id }, data });
}

export async function deleteFaq(id: number) {
  return prisma.faq.delete({ where: { id } });
}
