export type ChatRole = "user" | "assistant" | "assistant_reasoning" | "system";

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: number;
  isStreaming?: boolean;
  tokens?: number;
  parentId?: string;
}

export type FileType = "file" | "directory";

export interface FileNode {
  id: string;
  name: string;
  type: FileType;
  children?: FileNode[];
  language?: string;
  content?: string;
}