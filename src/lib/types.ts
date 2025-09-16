export type UserRole = 'client' | 'vet' | 'admin';

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: UserRole;
};

export type Pet = {
  id: string;
  name: string;
  species: string;
  breed: string;
  age: number;
  avatarUrl: string;
  ownerId: string;
};

export type AppointmentStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export type Appointment = {
  id: string;
  pet: Pet;
  vet: User;
  dateTime: Date;
  service: string;
  notes: string;
  status: AppointmentStatus;
};

export type Clinic = {
  id:string;
  name: string;
  address: string;
  phone: string;
}
