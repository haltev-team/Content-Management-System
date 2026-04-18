"use server";

import { prisma } from "../lib/prisma";

export type LocationCreateInput = {
  name: string;
  address?: string;
  city?: string;
  description?: string;
  image_url?: string;
  map_embed?: string;
  phone?: string;
  email?: string;
  is_active?: boolean;
};

export type LocationUpdateInput = Partial<LocationCreateInput>;

export async function getLocations(activeOnly = false) {
  return prisma.location.findMany({
    where: activeOnly ? { is_active: true } : undefined,
    orderBy: { name: "asc" },
  });
}

export async function getLocationById(id: number) {
  return prisma.location.findUnique({ where: { id } });
}

export async function createLocation(data: LocationCreateInput) {
  return prisma.location.create({ data });
}

export async function updateLocation(id: number, data: LocationUpdateInput) {
  return prisma.location.update({ where: { id }, data });
}

export async function deleteLocation(id: number) {
  return prisma.location.delete({ where: { id } });
}
