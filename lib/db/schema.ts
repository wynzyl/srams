import { relations, type InferInsertModel, type InferSelectModel } from "drizzle-orm";
import {
  index,
  integer,
  real,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";

const auditColumns = {
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  createdBy: text("created_by"),
  updatedAt: integer("updated_at", { mode: "timestamp" }),
  updatedBy: text("updated_by"),
  deletedAt: integer("deleted_at", { mode: "timestamp" }),
  deletedBy: text("deleted_by"),
};

export const users = sqliteTable(
  "users",
  {
    id: text("id").primaryKey(),
    email: text("email").notNull(),
    passwordHash: text("password_hash").notNull(),
    role: text("role").notNull(),
    status: text("status").notNull().default("active"),
    ...auditColumns,
  },
  (table) => [
    uniqueIndex("users_email_unique").on(table.email),
    index("users_role_idx").on(table.role),
  ],
);

export const sessions = sqliteTable(
  "sessions",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id),
    tokenHash: text("token_hash").notNull(),
    roleSnapshot: text("role_snapshot").notNull(),
    expiresAt: integer("expires_at", { mode: "timestamp" }).notNull(),
    lastRenewedAt: integer("last_renewed_at", { mode: "timestamp" }).notNull(),
    revokedAt: integer("revoked_at", { mode: "timestamp" }),
    createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  },
  (table) => [
    uniqueIndex("sessions_token_hash_unique").on(table.tokenHash),
    index("sessions_user_idx").on(table.userId),
    index("sessions_expires_at_idx").on(table.expiresAt),
  ],
);

export const loginAttempts = sqliteTable(
  "login_attempts",
  {
    id: text("id").primaryKey(),
    email: text("email").notNull(),
    successful: integer("successful", { mode: "boolean" }).notNull(),
    actorId: text("actor_id").references(() => users.id),
    createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  },
  (table) => [
    index("login_attempts_email_idx").on(table.email),
    index("login_attempts_created_at_idx").on(table.createdAt),
  ],
);

export const schoolYears = sqliteTable(
  "school_years",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    startsOn: text("starts_on").notNull(),
    endsOn: text("ends_on").notNull(),
    status: text("status").notNull().default("draft"),
    ...auditColumns,
  },
  (table) => [uniqueIndex("school_years_name_unique").on(table.name)],
);

export const gradeLevels = sqliteTable(
  "grade_levels",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    sortOrder: integer("sort_order").notNull(),
    ...auditColumns,
  },
  (table) => [uniqueIndex("grade_levels_name_unique").on(table.name)],
);

export const sections = sqliteTable(
  "sections",
  {
    id: text("id").primaryKey(),
    gradeLevelId: text("grade_level_id")
      .notNull()
      .references(() => gradeLevels.id),
    schoolYearId: text("school_year_id")
      .notNull()
      .references(() => schoolYears.id),
    name: text("name").notNull(),
    ...auditColumns,
  },
  (table) => [
    uniqueIndex("sections_scope_unique").on(table.gradeLevelId, table.schoolYearId, table.name),
  ],
);

export const students = sqliteTable(
  "students",
  {
    id: text("id").primaryKey(),
    studentNumber: text("student_number").notNull(),
    userId: text("user_id").references(() => users.id),
    firstName: text("first_name").notNull(),
    middleName: text("middle_name"),
    lastName: text("last_name").notNull(),
    birthDate: text("birth_date").notNull(),
    status: text("status").notNull().default("active"),
    ...auditColumns,
  },
  (table) => [
    uniqueIndex("students_student_number_unique").on(table.studentNumber),
    index("students_name_idx").on(table.lastName, table.firstName),
    index("students_status_idx").on(table.status),
  ],
);

export const parentsGuardians = sqliteTable(
  "parents_guardians",
  {
    id: text("id").primaryKey(),
    userId: text("user_id").references(() => users.id),
    fullName: text("full_name").notNull(),
    email: text("email"),
    phone: text("phone").notNull(),
    relationship: text("relationship").notNull(),
    ...auditColumns,
  },
  (table) => [index("parents_guardians_name_idx").on(table.fullName)],
);

export const studentGuardians = sqliteTable(
  "student_guardians",
  {
    id: text("id").primaryKey(),
    studentId: text("student_id")
      .notNull()
      .references(() => students.id),
    guardianId: text("guardian_id")
      .notNull()
      .references(() => parentsGuardians.id),
    isPrimary: integer("is_primary", { mode: "boolean" }).notNull().default(false),
    ...auditColumns,
  },
  (table) => [
    uniqueIndex("student_guardians_pair_unique").on(table.studentId, table.guardianId),
  ],
);

export const registrations = sqliteTable(
  "registrations",
  {
    id: text("id").primaryKey(),
    studentId: text("student_id").references(() => students.id),
    schoolYearId: text("school_year_id")
      .notNull()
      .references(() => schoolYears.id),
    targetGradeLevelId: text("target_grade_level_id")
      .notNull()
      .references(() => gradeLevels.id),
    status: text("status").notNull().default("pending"),
    decisionReason: text("decision_reason"),
    decidedAt: integer("decided_at", { mode: "timestamp" }),
    decidedBy: text("decided_by").references(() => users.id),
    ...auditColumns,
  },
  (table) => [
    index("registrations_status_idx").on(table.status),
    index("registrations_school_year_idx").on(table.schoolYearId),
  ],
);

export const enrollments = sqliteTable(
  "enrollments",
  {
    id: text("id").primaryKey(),
    studentId: text("student_id")
      .notNull()
      .references(() => students.id),
    schoolYearId: text("school_year_id")
      .notNull()
      .references(() => schoolYears.id),
    gradeLevelId: text("grade_level_id")
      .notNull()
      .references(() => gradeLevels.id),
    sectionId: text("section_id").references(() => sections.id),
    status: text("status").notNull().default("pending"),
    ...auditColumns,
  },
  (table) => [
    uniqueIndex("enrollments_student_school_year_unique").on(
      table.studentId,
      table.schoolYearId,
    ),
    index("enrollments_status_idx").on(table.status),
  ],
);

export const assessments = sqliteTable(
  "assessments",
  {
    id: text("id").primaryKey(),
    studentId: text("student_id")
      .notNull()
      .references(() => students.id),
    enrollmentId: text("enrollment_id")
      .notNull()
      .references(() => enrollments.id),
    status: text("status").notNull().default("draft"),
    totalAmount: real("total_amount").notNull(),
    balanceAmount: real("balance_amount").notNull(),
    ...auditColumns,
  },
  (table) => [
    index("assessments_student_idx").on(table.studentId),
    index("assessments_status_idx").on(table.status),
  ],
);

export const assessmentItems = sqliteTable("assessment_items", {
  id: text("id").primaryKey(),
  assessmentId: text("assessment_id")
    .notNull()
    .references(() => assessments.id),
  label: text("label").notNull(),
  amount: real("amount").notNull(),
  category: text("category").notNull(),
  ...auditColumns,
});

export const payments = sqliteTable(
  "payments",
  {
    id: text("id").primaryKey(),
    studentId: text("student_id")
      .notNull()
      .references(() => students.id),
    amount: real("amount").notNull(),
    method: text("method").notNull(),
    referenceNumber: text("reference_number"),
    status: text("status").notNull().default("posted"),
    receivedAt: integer("received_at", { mode: "timestamp" }).notNull(),
    postedBy: text("posted_by")
      .notNull()
      .references(() => users.id),
    ...auditColumns,
  },
  (table) => [
    index("payments_student_idx").on(table.studentId),
    index("payments_status_idx").on(table.status),
  ],
);

export const paymentAllocations = sqliteTable("payment_allocations", {
  id: text("id").primaryKey(),
  paymentId: text("payment_id")
    .notNull()
    .references(() => payments.id),
  assessmentItemId: text("assessment_item_id")
    .notNull()
    .references(() => assessmentItems.id),
  amount: real("amount").notNull(),
  ...auditColumns,
});

export const invoices = sqliteTable(
  "invoices",
  {
    id: text("id").primaryKey(),
    studentId: text("student_id")
      .notNull()
      .references(() => students.id),
    assessmentId: text("assessment_id")
      .notNull()
      .references(() => assessments.id),
    status: text("status").notNull().default("draft"),
    sentAt: integer("sent_at", { mode: "timestamp" }),
    dueAt: integer("due_at", { mode: "timestamp" }),
    ...auditColumns,
  },
  (table) => [index("invoices_status_idx").on(table.status)],
);

export const subjects = sqliteTable(
  "subjects",
  {
    id: text("id").primaryKey(),
    code: text("code").notNull(),
    name: text("name").notNull(),
    ...auditColumns,
  },
  (table) => [uniqueIndex("subjects_code_unique").on(table.code)],
);

export const teacherAssignments = sqliteTable(
  "teacher_assignments",
  {
    id: text("id").primaryKey(),
    teacherId: text("teacher_id")
      .notNull()
      .references(() => users.id),
    subjectId: text("subject_id")
      .notNull()
      .references(() => subjects.id),
    sectionId: text("section_id")
      .notNull()
      .references(() => sections.id),
    schoolYearId: text("school_year_id")
      .notNull()
      .references(() => schoolYears.id),
    ...auditColumns,
  },
  (table) => [
    uniqueIndex("teacher_assignments_scope_unique").on(
      table.teacherId,
      table.subjectId,
      table.sectionId,
      table.schoolYearId,
    ),
  ],
);

export const gradeRecords = sqliteTable(
  "grade_records",
  {
    id: text("id").primaryKey(),
    studentId: text("student_id")
      .notNull()
      .references(() => students.id),
    teacherAssignmentId: text("teacher_assignment_id")
      .notNull()
      .references(() => teacherAssignments.id),
    gradingPeriod: text("grading_period").notNull(),
    writtenWork: real("written_work").notNull(),
    performanceTask: real("performance_task").notNull(),
    quarterlyAssessment: real("quarterly_assessment").notNull(),
    finalGrade: real("final_grade").notNull(),
    status: text("status").notNull().default("draft"),
    ...auditColumns,
  },
  (table) => [
    uniqueIndex("grade_records_scope_unique").on(
      table.studentId,
      table.teacherAssignmentId,
      table.gradingPeriod,
    ),
    index("grade_records_status_idx").on(table.status),
  ],
);

export const auditLogs = sqliteTable(
  "audit_logs",
  {
    id: text("id").primaryKey(),
    actorId: text("actor_id").references(() => users.id),
    action: text("action").notNull(),
    targetEntity: text("target_entity").notNull(),
    targetId: text("target_id").notNull(),
    previousStateSummary: text("previous_state_summary"),
    newStateSummary: text("new_state_summary"),
    requestId: text("request_id"),
    createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  },
  (table) => [
    index("audit_logs_actor_idx").on(table.actorId),
    index("audit_logs_target_idx").on(table.targetEntity, table.targetId),
    index("audit_logs_created_at_idx").on(table.createdAt),
  ],
);

export const studentRelations = relations(students, ({ many }) => ({
  enrollments: many(enrollments),
  assessments: many(assessments),
  payments: many(payments),
  gradeRecords: many(gradeRecords),
}));

export const enrollmentRelations = relations(enrollments, ({ one }) => ({
  student: one(students, {
    fields: [enrollments.studentId],
    references: [students.id],
  }),
  schoolYear: one(schoolYears, {
    fields: [enrollments.schoolYearId],
    references: [schoolYears.id],
  }),
}));

export type User = InferSelectModel<typeof users>;
export type NewUser = InferInsertModel<typeof users>;
export type Session = InferSelectModel<typeof sessions>;
export type NewSession = InferInsertModel<typeof sessions>;
export type Student = InferSelectModel<typeof students>;
export type NewStudent = InferInsertModel<typeof students>;
