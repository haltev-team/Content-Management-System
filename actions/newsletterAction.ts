"use server";

import { prisma } from "../lib/prisma";

export async function subscribe(email: string) {
  return prisma.newsletterSubscriber.upsert({
    where: { email },
    create: { email },
    update: { is_subscribed: true, unsubscribed_at: null },
  });
}

export async function unsubscribe(email: string) {
  return prisma.newsletterSubscriber.update({
    where: { email },
    data: { is_subscribed: false, unsubscribed_at: new Date() },
  });
}

export async function getSubscribers(activeOnly = true) {
  return prisma.newsletterSubscriber.findMany({
    where: activeOnly ? { is_subscribed: true } : undefined,
    orderBy: { subscribed_at: "desc" },
  });
}

export async function deleteSubscriber(id: number) {
  return prisma.newsletterSubscriber.delete({ where: { id } });
}
