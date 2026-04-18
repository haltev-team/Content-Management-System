"use server";

import { prisma } from "../lib/prisma";
import { LeadStatus, LeadSource } from "../../generated/prisma/client";

export type LeadCreateInput = {
  name: string;
  phone: string;
  email: string;
  program_id?: number;
  source?: LeadSource;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  city?: string;
  current_job?: string;
  motivation?: string;
};

export type LeadFilters = {
  status?: LeadStatus;
  program_id?: number;
  source?: LeadSource;
};

export async function getLeads(filters: LeadFilters = {}) {
  return prisma.lead.findMany({
    where: filters,
    include: { program: { select: { id: true, title: true } } },
    orderBy: { requested_at: "desc" },
  });
}

export async function getLeadById(id: number) {
  return prisma.lead.findUnique({
    where: { id },
    include: { program: true },
  });
}

export async function createLead(data: LeadCreateInput) {
  return prisma.lead.create({ data });
}

export async function updateLeadStatus(id: number, status: LeadStatus, notes?: string) {
  return prisma.lead.update({
    where: { id },
    data: {
      status,
      ...(notes !== undefined && { notes }),
      ...(status === "contacted" && { contacted_at: new Date() }),
      updated_at: new Date(),
    },
  });
}

export async function deleteLead(id: number) {
  return prisma.lead.delete({ where: { id } });
}
