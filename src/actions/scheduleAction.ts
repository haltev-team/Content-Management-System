"use server";

import { prisma } from "../lib/prisma";
import { ScheduleType, ScheduleFormat } from "../../generated/prisma/client";

export type ScheduleCreateInput = {
  program_id: number;
  type: ScheduleType;
  format?: ScheduleFormat;
  title?: string;
  location?: string;
  start_date: Date;
  end_date?: Date;
  registration_deadline?: Date;
  seats_total?: number;
  is_open?: boolean;
};

export type ScheduleUpdateInput = Partial<ScheduleCreateInput>;

export async function getSchedules(program_id?: number, openOnly = false) {
  return prisma.schedule.findMany({
    where: {
      ...(program_id && { program_id }),
      ...(openOnly && { is_open: true }),
    },
    include: { program: { select: { id: true, title: true } } },
    orderBy: { start_date: "asc" },
  });
}

export async function getScheduleById(id: number) {
  return prisma.schedule.findUnique({
    where: { id },
    include: { program: true },
  });
}

export async function createSchedule(data: ScheduleCreateInput) {
  return prisma.schedule.create({ data });
}

export async function updateSchedule(id: number, data: ScheduleUpdateInput) {
  return prisma.schedule.update({
    where: { id },
    data: { ...data, updated_at: new Date() },
  });
}

export async function deleteSchedule(id: number) {
  return prisma.schedule.delete({ where: { id } });
}

export async function incrementSeatsFilled(id: number) {
  return prisma.schedule.update({
    where: { id },
    data: { seats_filled: { increment: 1 } },
  });
}
