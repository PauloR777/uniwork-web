export type JobRecord = {
  _id: string;
  title: string;
  location: string;
  desc: string;
  contact: string;
  price: number;
  payment: string;
  status: 'available' | 'accepted' | 'completed';
  studentId: string;
  acceptedBy?: string | null;
  createdAt: string;
  updatedAt: string;
};
