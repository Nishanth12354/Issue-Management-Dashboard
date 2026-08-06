import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
 id:text("id").primaryKey(), name:text("name").notNull(), email:text("email").notNull().unique(), role:text("role").notNull().default("member"), avatar:text("avatar"), createdAt:text("created_at").notNull(),
});
export const projects = sqliteTable("projects", {
 id:text("id").primaryKey(), name:text("name").notNull(), description:text("description").notNull(), ownerId:text("owner_id").notNull(), status:text("status").notNull(), startDate:text("start_date"), dueDate:text("due_date"), createdAt:text("created_at").notNull(),
});
export const issues = sqliteTable("issues", {
 id:text("id").primaryKey(), issueNumber:integer("issue_number").notNull(), projectId:text("project_id").notNull(), title:text("title").notNull(), description:text("description").notNull(), status:text("status").notNull(), priority:text("priority").notNull(), issueType:text("issue_type").notNull(), reporterId:text("reporter_id").notNull(), assigneeId:text("assignee_id"), dueDate:text("due_date"), estimatedEffort:integer("estimated_effort"), createdAt:text("created_at").notNull(), updatedAt:text("updated_at").notNull(),
});
export const comments = sqliteTable("comments", {id:text("id").primaryKey(),issueId:text("issue_id").notNull(),userId:text("user_id").notNull(),message:text("message").notNull(),createdAt:text("created_at").notNull(),updatedAt:text("updated_at").notNull()});
export const activity = sqliteTable("activity", {id:text("id").primaryKey(),issueId:text("issue_id").notNull(),userId:text("user_id").notNull(),actionType:text("action_type").notNull(),description:text("description").notNull(),createdAt:text("created_at").notNull()});

export const workspaceProfiles = sqliteTable("workspace_profiles", {
 userId:text("user_id").primaryKey(),name:text("name").notNull(),email:text("email").notNull(),role:text("role").notNull(),organization:text("organization").notNull(),workspaceName:text("workspace_name").notNull(),createdAt:text("created_at").notNull(),
});
export const workspaceMembers = sqliteTable("workspace_members", {
 id:text("id").primaryKey(),workspaceId:text("workspace_id").notNull(),name:text("name").notNull(),email:text("email").notNull(),role:text("role").notNull(),initials:text("initials").notNull(),color:text("color").notNull(),createdAt:text("created_at").notNull(),
});
export const workspaceProjects = sqliteTable("workspace_projects", {
 id:text("id").primaryKey(),workspaceId:text("workspace_id").notNull(),name:text("name").notNull(),description:text("description").notNull(),status:text("status").notNull(),due:text("due"),completion:integer("completion").notNull().default(0),color:text("color").notNull(),createdAt:text("created_at").notNull(),
});
export const workspaceIssues = sqliteTable("workspace_issues", {
 id:text("id").primaryKey(),workspaceId:text("workspace_id").notNull(),issueKey:text("issue_key").notNull(),projectId:text("project_id").notNull(),title:text("title").notNull(),status:text("status").notNull(),priority:text("priority").notNull(),issueType:text("issue_type").notNull(),labels:text("labels").notNull(),assigneeId:text("assignee_id"),assignee:text("assignee"),initials:text("initials"),due:text("due"),comments:integer("comments").notNull().default(0),createdAt:text("created_at").notNull(),updatedAt:text("updated_at").notNull(),
});
export const workspaceActivity = sqliteTable("workspace_activity", {
 id:text("id").primaryKey(),workspaceId:text("workspace_id").notNull(),actor:text("actor").notNull(),initials:text("initials").notNull(),color:text("color").notNull(),description:text("description").notNull(),createdAt:text("created_at").notNull(),
});
