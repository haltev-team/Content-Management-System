"use server";

import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";
import { Prisma, ProgramType, ProgramLevel, AudienceType } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export type ProgramCreateInput = {
  type: ProgramType;
  title: string;
  slug: string;
  description?: string;
  short_description?: string;
  thumbnail_url?: string;
  duration_weeks?: number;
  price?: number;
  discounted_price?: number;
  level?: ProgramLevel;
  audience?: AudienceType;
  category_id?: number;
  is_featured?: boolean;
  is_published?: boolean;
  syllabus_url?: string;
  prerequisites?: string;
  max_enrollment?: number;
};

export type ProgramUpdateInput = Partial<ProgramCreateInput>;

export type ProgramFilters = {
  type?: ProgramType;
  level?: ProgramLevel;
  audience?: AudienceType;
  category_id?: number;
  is_featured?: boolean;
  is_published?: boolean;
  search?: string;
};

export async function getPrograms(filters: ProgramFilters = {}) {
  return unstable_cache(
    async () => {
      const { search, ...rest } = filters;

      const where: Prisma.ProgramWhereInput = {
        ...rest,
        ...(search && {
          OR: [
            { title: { contains: search, mode: "insensitive" } },
            { description: { contains: search, mode: "insensitive" } },
          ],
        }),
      };

      return prisma.program.findMany({
        where,
        include: {
          category: true,
          features: { orderBy: { sort_order: "asc" } },
          outcomes: { orderBy: { sort_order: "asc" } },
        },
        orderBy: { created_at: "asc" },
      });
    },
    ["programs", JSON.stringify(filters)],
    { tags: ["programs"] }
  )();
}

export async function getProgramById(id: number) {
  return prisma.program.findUnique({
    where: { id },
    include: {
      category: true,
      features: { orderBy: { sort_order: "asc" } },
      outcomes: { orderBy: { sort_order: "asc" } },
      instructors: { include: { instructor: true } },
      schedules: { orderBy: { start_date: "asc" } },
      testimonials: { where: { is_published: true } },
      faqs: { where: { is_published: true }, orderBy: { sort_order: "asc" } },
    },
  });
}

export async function getProgramBySlug(slug: string) {
  return prisma.program.findUnique({
    where: { slug },
    include: {
      category: true,
      features: { orderBy: { sort_order: "asc" } },
      outcomes: { orderBy: { sort_order: "asc" } },
      instructors: { include: { instructor: true } },
      schedules: { orderBy: { start_date: "asc" } },
      testimonials: { where: { is_published: true } },
      faqs: { where: { is_published: true }, orderBy: { sort_order: "asc" } },
    },
  });
}

export async function createProgram(data: ProgramCreateInput): Promise<void> {
  await prisma.program.create({ data });
  revalidateTag("programs", "max");
}

export async function updateProgram(id: number, data: ProgramUpdateInput): Promise<void> {
  await prisma.program.update({
    where: { id },
    data: { ...data, updated_at: new Date() },
  });
  revalidateTag("programs", "max");

}

export async function deleteProgram(id: number): Promise<void> {
  await prisma.program.delete({ where: { id } });
  revalidateTag("programs", "max");
}

export async function togglePublished(id: number, is_published: boolean): Promise<void> {
  await prisma.program.update({
    where: { id },
    data: { is_published, updated_at: new Date() },
  });
  revalidateTag("programs", "max");
}

export async function toggleFeatured(id: number, is_featured: boolean): Promise<void> {
  await prisma.program.update({
    where: { id },
    data: { is_featured, updated_at: new Date() },
  });
  revalidateTag("programs", "max");
}
