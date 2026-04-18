"use server";

import { prisma } from "../lib/prisma";

export type CorporateInquiryCreateInput = {
  company_name: string;
  work_email: string;
  training_interest?: string;
  headcount?: number;
  message?: string;
};

export async function getCorporateInquiries(status?: string) {
  return prisma.corporateInquiry.findMany({
    where: status ? { status } : undefined,
    orderBy: { submitted_at: "desc" },
  });
}

export async function getCorporateInquiryById(id: number) {
  return prisma.corporateInquiry.findUnique({ where: { id } });
}

export async function createCorporateInquiry(data: CorporateInquiryCreateInput) {
  return prisma.corporateInquiry.create({ data });
}

export async function updateInquiryStatus(id: number, status: "new" | "contacted" | "closed") {
  return prisma.corporateInquiry.update({ where: { id }, data: { status } });
}

export async function deleteCorporateInquiry(id: number) {
  return prisma.corporateInquiry.delete({ where: { id } });
}
