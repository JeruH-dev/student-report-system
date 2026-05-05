export interface Student {
  id: string;
  name: string;
  age: number;
  grade: string;
  class?: string;
  scores?: number[];
}

export interface Score {
  id: string;
  studentId: string;
  subject: string;
  marks: number;
}

export interface Report {
  studentId: string;
  studentName: string;
  totalMarks: number;
  averageMarks: number;
  grades: string;
}

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}
