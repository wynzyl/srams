"use server";

import { logger } from "@/lib/observability/logger";

type AuditEventInput = {
  actorId?: string;
  action: string;
  targetEntity: string;
  targetId: string;
  requestId?: string;
};

export async function recordAuditEvent(input: AuditEventInput) {
  logger.info("audit.event", {
    actorId: input.actorId,
    action: input.action,
    target: `${input.targetEntity}:${input.targetId}`,
    requestId: input.requestId,
  });
}
