"use server";

import { prisma } from "../lib/prisma";

export type ServiceCreateInput = {
  title: string;
  slug: string;
  description?: string;
  short_description?: string;
  icon_url?: string;
  thumbnail_url?: string;
  is_published?: boolean;
  sort_order?: number;
};

export type ServiceUpdateInput = Partial<ServiceCreateInput>;

export type ServiceFeatureInput = {
  feature: string;
  sort_order?: number;
};

export async function getServices(publishedOnly = false) {
  return prisma.service.findMany({
    where: publishedOnly ? { is_published: true } : undefined,
    include: { features: { orderBy: { sort_order: "asc" } } },
    orderBy: { sort_order: "asc" },
  });
}

export async function getServiceById(id: number) {
  return prisma.service.findUnique({
    where: { id },
    include: { features: { orderBy: { sort_order: "asc" } } },
  });
}

export async function getServiceBySlug(slug: string) {
  return prisma.service.findUnique({
    where: { slug },
    include: { features: { orderBy: { sort_order: "asc" } } },
  });
}

export async function createService(data: ServiceCreateInput) {
  return prisma.service.create({ data });
}

export async function updateService(id: number, data: ServiceUpdateInput) {
  return prisma.service.update({
    where: { id },
    data: { ...data, updated_at: new Date() },
  });
}

export async function deleteService(id: number) {
  return prisma.service.delete({ where: { id } });
}

export async function addServiceFeature(service_id: number, data: ServiceFeatureInput) {
  return prisma.serviceFeature.create({ data: { service_id, ...data } });
}

export async function deleteServiceFeature(id: number) {
  return prisma.serviceFeature.delete({ where: { id } });
}
