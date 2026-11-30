
import { z } from "zod";
export const PRIORITIES = ["none", "low", "medium", "high", "urgent"] as const;
export const issueSchema = z.object({
  title: z.string().min(1, "Сарлавҳа лозим"),
  description: z.string().optional(),
  state_id: z.string().min(1, "Статусро интихоб кунед"),
  priority: z.enum(PRIORITIES),
  assignee_ids: z.array(z.string()).optional(),
  label_ids: z.array(z.string()).optional(),
  due_date: z.string().optional(),
});
export type IssueForm = z.infer<typeof issueSchema>;
