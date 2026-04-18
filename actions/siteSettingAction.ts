"use server";

import { prisma } from "../lib/prisma";

export async function getSetting(key: string) {
  return prisma.siteSetting.findUnique({ where: { key } });
}

export async function getSettings(keys?: string[]) {
  return prisma.siteSetting.findMany({
    where: keys ? { key: { in: keys } } : undefined,
  });
}

export async function setSetting(key: string, value: string) {
  return prisma.siteSetting.upsert({
    where: { key },
    create: { key, value },
    update: { value, updated_at: new Date() },
  });
}

export async function setSettings(entries: { key: string; value: string }[]) {
  return Promise.all(entries.map(({ key, value }) => setSetting(key, value)));
}

export async function deleteSetting(key: string) {
  return prisma.siteSetting.delete({ where: { key } });
}
