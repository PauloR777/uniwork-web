export interface IStudent {
  _id?: string;
  studentId: string;
  password: string;
  secretPin: string;
}

export interface IJob {
  _id?: string;
  title: string;
  location: string;
  desc: string;
  contact: string;
  price: number;
  payment: string;
  status: 'available' | 'accepted' | 'completed';
  studentId: string;
  acceptedBy?: string | null;
  createdAt?: string;
  updatedAt?: string;
}