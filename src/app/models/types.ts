export type UserRole = 'student' | 'teacher';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  courses?: string; // Comma-separated list in backend
}

export type TaskStatus = 'pending' | 'submitted' | 'overdue' | 'graded';

export interface Task {
  id: string;
  title: string;
  subject: string;
  description: string;
  dueDate: string;
  status: TaskStatus;
  grade?: number;
  feedback?: string;
  teacherName: string;
  attachments?: string;
  submittedDate?: string;
  maxGrade: number;
}

export interface StudentSubmission {
  id: string;
  taskId: string;
  studentId: string;
  studentName: string;
  submittedDate?: string;
  status: 'submitted' | 'reviewed' | 'graded';
  grade?: number;
  feedback?: string;
  fileName?: string;
  comment?: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  recipientId: string;
  recipientName: string;
  recipientRole: UserRole;
  content: string;
  timestamp: string;
  isRead: boolean;
}

export interface Conversation {
  id: string; // Other participant's ID
  participantId: string;
  participantName: string;
  participantRole: UserRole;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: Message[];
}

export interface Notification {
  id: string;
  recipientId: string;
  type: 'new_task' | 'deadline' | 'graded' | 'new_message' | 'submission';
  title: string;
  description: string;
  timestamp: string;
  isRead: boolean;
  taskId?: string;
}
