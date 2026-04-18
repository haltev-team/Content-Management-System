"use server";

import { prisma } from "../lib/prisma";

export type MediaCreateInput = {
  filename: string;
  url: string;
  alt_text?: string;
  mime_type?: string;
  size_bytes?: bigint;
};

export async function getMedia(mime_type?: string) {
  return prisma.media.findMany({
    where: mime_type ? { mime_type: { startsWith: mime_type } } : undefined,
    orderBy: { uploaded_at: "desc" },
  });
}

export async function getMediaById(id: number) {
  return prisma.media.findUnique({ where: { id } });
}

export async function createMedia(data: MediaCreateInput) {
  return prisma.media.create({ data });
}

export async function updateMediaAltText(id: number, alt_text: string) {
  return prisma.media.update({ where: { id }, data: { alt_text } });
}

export async function deleteMedia(id: number) {
  return prisma.media.delete({ where: { id } });
}
