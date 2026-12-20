CREATE TABLE `qa_turns` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`question` text NOT NULL,
	`answer` text NOT NULL,
	`evidence` text NOT NULL,
	`target` text,
	`matched` integer NOT NULL,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `qa_user_created_idx` ON `qa_turns` (`user_id`,`created_at`);
