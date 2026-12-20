import { sqliteTable, text, integer, index } from "drizzle-orm/sqlite-core";

export const qaTurns = sqliteTable("qa_turns", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  conversationId: text("conversation_id"),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  attachmentName: text("attachment_name"),
  imageObservation: text("image_observation"),
  evidence: text("evidence").notNull(),
  literatureEvidence: text("literature_evidence"),
  target: text("target"),
  matched: integer("matched", { mode: "boolean" }).notNull(),
  createdAt: integer("created_at").notNull(),
}, (table) => [
  index("qa_user_created_idx").on(table.userId, table.createdAt),
  index("qa_conversation_created_idx").on(table.userId, table.conversationId, table.createdAt),
]);
