"use server";

import { randomUUID } from "node:crypto";
import { db } from "@/lib/db/client";
import { auditLogs } from "@/lib/db/schema";
import { logger } from "@/lib/observability/logger";

type AuditEventInput = {
  actorId?: string;
  action: string;
  targetEntity: string;
  targetId: string;
  previousStateSummary?: string;
  newStateSummary?: string;
  requestId?: string;
};

export async function recordAuditEvent(input: AuditEventInput) {
  await db.insert(auditLogs).values({
    id: randomUUID(),
    actorId: input.actorId,
    action: input.action,
    targetEntity: input.targetEntity,
    targetId: input.targetId,
    previousStateSummary: input.previousStateSummary,
    newStateSummary: input.newStateSummary,
    requestId: input.requestId,
    createdAt: new Date(),
  });

  logger.info("audit.event", {
    actorId: input.actorId,
    action: input.action,
    target: `${input.targetEntity}:${input.targetId}`,
    requestId: input.requestId,
  });
}
