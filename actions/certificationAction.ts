"use server";

import { prisma } from "../lib/prisma";

export type CertificationTrackCreateInput = {
  name: string;
  slug: string;
  level?: string;
  description?: string;
  issuing_body?: string;
  badge_url?: string;
  program_id?: number;
};

export type CertificationTrackUpdateInput = Partial<CertificationTrackCreateInput>;

export type CompetencyInput = {
  competency: string;
  sort_order?: number;
};

export async function getCertificationTracks(program_id?: number) {
  return prisma.certificationTrack.findMany({
    where: program_id ? { program_id } : undefined,
    include: { competencies: { orderBy: { sort_order: "asc" } }, program: { select: { id: true, title: true } } },
    orderBy: { name: "asc" },
  });
}

export async function getCertificationTrackById(id: number) {
  return prisma.certificationTrack.findUnique({
    where: { id },
    include: { competencies: { orderBy: { sort_order: "asc" } }, program: true },
  });
}

export async function getCertificationTrackBySlug(slug: string) {
  return prisma.certificationTrack.findUnique({
    where: { slug },
    include: { competencies: { orderBy: { sort_order: "asc" } }, program: true },
  });
}

export async function createCertificationTrack(data: CertificationTrackCreateInput) {
  return prisma.certificationTrack.create({ data });
}

export async function updateCertificationTrack(id: number, data: CertificationTrackUpdateInput) {
  return prisma.certificationTrack.update({ where: { id }, data });
}

export async function deleteCertificationTrack(id: number) {
  return prisma.certificationTrack.delete({ where: { id } });
}

export async function addCompetency(certification_track_id: number, data: CompetencyInput) {
  return prisma.certificationCompetency.create({ data: { certification_track_id, ...data } });
}

export async function deleteCompetency(id: number) {
  return prisma.certificationCompetency.delete({ where: { id } });
}
