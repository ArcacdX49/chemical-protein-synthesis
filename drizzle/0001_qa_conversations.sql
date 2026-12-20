ALTER TABLE `qa_turns` ADD `conversation_id` text;--> statement-breakpoint
ALTER TABLE `qa_turns` ADD `attachment_name` text;--> statement-breakpoint
ALTER TABLE `qa_turns` ADD `image_observation` text;--> statement-breakpoint
CREATE INDEX `qa_conversation_created_idx` ON `qa_turns` (`user_id`,`conversation_id`,`created_at`);
