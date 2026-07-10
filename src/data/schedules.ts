import { Schedule } from "@/types";

export const schedules: Schedule[] = [
  // AI Digital Marketing Bootcamp (prog-1)
  {
    id: "sch-1",
    program_id: "prog-1",
    type: "class",
    format: "weekend",
    title: "Batch 8 — AI Digital Marketing Bootcamp",
    location: "Jakarta Campus + Online",
    start_date: "2026-06-07",
    end_date: "2026-12-05",
    registration_deadline: "2026-05-31",
    seats_total: 30,
    seats_filled: 22,
    is_open: true,
  },
  {
    id: "sch-2",
    program_id: "prog-1",
    type: "class",
    format: "night",
    title: "Batch 9 — AI Digital Marketing Bootcamp",
    location: "Online (Zoom)",
    start_date: "2026-07-13",
    end_date: "2027-01-09",
    registration_deadline: "2026-07-06",
    seats_total: 25,
    seats_filled: 5,
    is_open: true,
  },
  // AI Fullstack Website Bootcamp (prog-2)
  {
    id: "sch-3",
    program_id: "prog-2",
    type: "class",
    format: "full_day",
    title: "Batch 12 — AI Fullstack Website Bootcamp",
    location: "Jakarta Campus",
    start_date: "2026-06-01",
    end_date: "2026-11-28",
    registration_deadline: "2026-05-25",
    seats_total: 25,
    seats_filled: 25,
    is_open: false,
  },
  {
    id: "sch-4",
    program_id: "prog-2",
    type: "class",
    format: "weekend",
    title: "Batch 13 — AI Fullstack Website Bootcamp",
    location: "Jakarta Campus + Online",
    start_date: "2026-07-05",
    end_date: "2027-01-03",
    registration_deadline: "2026-06-28",
    seats_total: 25,
    seats_filled: 12,
    is_open: true,
  },
  // AI Machine Learning Bootcamp (prog-3)
  {
    id: "sch-5",
    program_id: "prog-3",
    type: "class",
    format: "weekend",
    title: "Batch 6 — AI Machine Learning Bootcamp",
    location: "Jakarta Campus + Online",
    start_date: "2026-06-14",
    end_date: "2026-12-12",
    registration_deadline: "2026-06-07",
    seats_total: 20,
    seats_filled: 14,
    is_open: true,
  },
  {
    id: "sch-6",
    program_id: "prog-3",
    type: "class",
    format: "night",
    title: "Batch 7 — AI Machine Learning Bootcamp",
    location: "Online (Zoom)",
    start_date: "2026-08-03",
    end_date: "2027-01-31",
    registration_deadline: "2026-07-27",
    seats_total: 20,
    seats_filled: 2,
    is_open: true,
  },
  // AI Fullstack Android Bootcamp (prog-4)
  {
    id: "sch-7",
    program_id: "prog-4",
    type: "class",
    format: "weekend",
    title: "Batch 5 — AI Fullstack Android Bootcamp",
    location: "Jakarta Campus + Online",
    start_date: "2026-07-12",
    end_date: "2027-01-10",
    registration_deadline: "2026-07-05",
    seats_total: 20,
    seats_filled: 8,
    is_open: true,
  },
  // AI Web & Mobile Bootcamp (prog-7)
  {
    id: "sch-8",
    program_id: "prog-7",
    type: "class",
    format: "full_day",
    title: "Batch 4 — AI Web & Mobile Bootcamp",
    location: "Jakarta Campus",
    start_date: "2026-06-22",
    end_date: "2026-12-20",
    registration_deadline: "2026-06-15",
    seats_total: 25,
    seats_filled: 18,
    is_open: true,
  },
  // Data Science Beginner reguler (prog-5)
  {
    id: "sch-9",
    program_id: "prog-5",
    type: "class",
    format: "weekend",
    title: "Sesi Reguler — Data Science Beginner (Jun 2026)",
    location: "Online (Zoom)",
    start_date: "2026-06-07",
    end_date: "2026-09-14",
    registration_deadline: "2026-06-01",
    seats_total: 20,
    seats_filled: 11,
    is_open: true,
  },
  // Cyber Security reguler (prog-6)
  {
    id: "sch-10",
    program_id: "prog-6",
    type: "class",
    format: "night",
    title: "Sesi Reguler — Modern Cyber Security (Jun 2026)",
    location: "Online (Zoom)",
    start_date: "2026-06-09",
    end_date: "2026-09-14",
    registration_deadline: "2026-06-02",
    seats_total: 20,
    seats_filled: 7,
    is_open: true,
  },
  // Game Development intensive (prog-9)
  {
    id: "sch-11",
    program_id: "prog-9",
    type: "class",
    format: "weekend",
    title: "Intensif — AI Game Development (Jul 2026)",
    location: "Jakarta Campus + Online",
    start_date: "2026-07-05",
    end_date: "2026-12-13",
    registration_deadline: "2026-06-28",
    seats_total: 15,
    seats_filled: 5,
    is_open: true,
  },
];

export function getSchedulesByProgramId(programId: string): Schedule[] {
  return schedules.filter((s) => s.program_id === programId);
}

export function getOpenSchedules(): Schedule[] {
  return schedules.filter((s) => s.is_open);
}

export type ProgramStatus = "open" | "running" | "full" | "closed";

export function getProgramStatus(
  programId: string,
  preFetchedSchedules?: Schedule[],
): ProgramStatus {
  const list = preFetchedSchedules ?? getSchedulesByProgramId(programId);
  if (list.length === 0) return "closed";

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Open registration with seats available
  if (list.some((s) => s.is_open && s.seats_filled < s.seats_total)) return "open";

  // Batch currently running (started, not yet ended)
  if (
    list.some((s) => {
      const start = new Date(s.start_date);
      const end = new Date(s.end_date);
      return start <= today && today <= end;
    })
  )
    return "running";

  // All open batches are full
  if (list.some((s) => s.is_open && s.seats_filled >= s.seats_total)) return "full";

  return "closed";
}
