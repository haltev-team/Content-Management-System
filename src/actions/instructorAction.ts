"use server";

import { prisma } from "../lib/prisma";

export type InstructorCreateInput = {
  name: string;
  title?: string;
  bio?: string;
  photo_url?: string;
  linkedin_url?: string;
  is_active?: boolean;
};

export type InstructorUpdateInput = Partial<InstructorCreateInput>;

export async function getInstructors(activeOnly = false) {
  return prisma.instructor.findMany({
    where: activeOnly ? { is_active: true } : undefined,
    include: { programs: { include: { program: { select: { id: true, title: true } } } } },
    orderBy: { name: "asc" },
  });
}

export async function getInstructorById(id: number) {
  return prisma.instructor.findUnique({
    where: { id },
    include: { programs: { include: { program: true } } },
  });
}

export async function createInstructor(data: InstructorCreateInput) {
  return prisma.instructor.create({ data });
}

export async function updateInstructor(id: number, data: InstructorUpdateInput) {
  return prisma.instructor.update({ where: { id }, data });
}

export async function deleteInstructor(id: number) {
  return prisma.instructor.delete({ where: { id } });
}

export async function assignInstructorToProgram(
  program_id: number,
  instructor_id: number,
  role = "instructor"
) {
  return prisma.programInstructor.create({ data: { program_id, instructor_id, role } });
}

export async function removeInstructorFromProgram(program_id: number, instructor_id: number) {
  return prisma.programInstructor.delete({ where: { program_id_instructor_id: { program_id, instructor_id } } });
}
