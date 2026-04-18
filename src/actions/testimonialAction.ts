"use server";

import { prisma } from "../lib/prisma";

export type TestimonialCreateInput = {
  author_name: string;
  author_title?: string;
  author_company?: string;
  author_photo_url?: string;
  quote: string;
  rating?: number;
  program_id?: number;
  is_featured?: boolean;
  is_published?: boolean;
};

export type TestimonialUpdateInput = Partial<TestimonialCreateInput>;

export async function getTestimonials(program_id?: number, featuredOnly = false) {
  return prisma.testimonial.findMany({
    where: {
      is_published: true,
      ...(program_id && { program_id }),
      ...(featuredOnly && { is_featured: true }),
    },
    include: { program: { select: { id: true, title: true } } },
    orderBy: { created_at: "desc" },
  });
}

export async function getTestimonialById(id: number) {
  return prisma.testimonial.findUnique({
    where: { id },
    include: { program: true },
  });
}

export async function createTestimonial(data: TestimonialCreateInput) {
  return prisma.testimonial.create({ data });
}

export async function updateTestimonial(id: number, data: TestimonialUpdateInput) {
  return prisma.testimonial.update({ where: { id }, data });
}

export async function deleteTestimonial(id: number) {
  return prisma.testimonial.delete({ where: { id } });
}

export async function toggleTestimonialFeatured(id: number, is_featured: boolean) {
  return prisma.testimonial.update({ where: { id }, data: { is_featured } });
}
