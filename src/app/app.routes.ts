import { Routes } from '@angular/router';

// Auth Pages
import { SplashPage } from './pages/splash-page';
import { RoleSelectionPage } from './pages/role-selection-page';
import { LoginPage } from './pages/login-page';
import { RegisterPage } from './pages/register-page';
import { ForgotPasswordPage } from './pages/forgot-password-page';

// Student Pages
import { StudentDashboard } from './pages/student/student-dashboard';
import { StudentTasks } from './pages/student/student-tasks';
import { StudentTaskDetail } from './pages/student/student-task-detail';
import { StudentSubmitTask } from './pages/student/student-submit-task';
import { StudentSubmissions } from './pages/student/student-submissions';
import { StudentFeedback } from './pages/student/student-feedback';
import { StudentMessages } from './pages/student/student-messages';
import { StudentNotifications } from './pages/student/student-notifications';
import { StudentProfile } from './pages/student/student-profile';

// Teacher Pages
import { TeacherDashboard } from './pages/teacher/teacher-dashboard';
import { TeacherCreateTask } from './pages/teacher/teacher-create-task';
import { TeacherActivities } from './pages/teacher/teacher-activities';
import { TeacherSubmissions } from './pages/teacher/teacher-submissions';
import { TeacherEvaluate } from './pages/teacher/teacher-evaluate';
import { TeacherMessages } from './pages/teacher/teacher-messages';
import { TeacherNotifications } from './pages/teacher/teacher-notifications';
import { TeacherProfile } from './pages/teacher/teacher-profile';

export const routes: Routes = [
  // Auth routes
  { path: '', component: SplashPage },
  { path: 'select-role', component: RoleSelectionPage },
  { path: 'login', component: LoginPage },
  { path: 'register', component: RegisterPage },
  { path: 'forgot-password', component: ForgotPasswordPage },

  // Student routes
  { path: 'student/dashboard', component: StudentDashboard },
  { path: 'student/tasks', component: StudentTasks },
  { path: 'student/tasks/:id', component: StudentTaskDetail },
  { path: 'student/tasks/:id/submit', component: StudentSubmitTask },
  { path: 'student/submissions', component: StudentSubmissions },
  { path: 'student/feedback', component: StudentFeedback },
  { path: 'student/messages', component: StudentMessages },
  { path: 'student/notifications', component: StudentNotifications },
  { path: 'student/profile', component: StudentProfile },

  // Teacher routes
  { path: 'teacher/dashboard', component: TeacherDashboard },
  { path: 'teacher/create-task', component: TeacherCreateTask },
  { path: 'teacher/activities', component: TeacherActivities },
  { path: 'teacher/submissions/:id', component: TeacherSubmissions },
  { path: 'teacher/evaluate/:id', component: TeacherEvaluate },
  { path: 'teacher/messages', component: TeacherMessages },
  { path: 'teacher/notifications', component: TeacherNotifications },
  { path: 'teacher/profile', component: TeacherProfile },

  // Wildcard fallback
  { path: '**', redirectTo: '' }
];
