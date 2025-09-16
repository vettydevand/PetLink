import type { User, Pet, Appointment, Clinic } from './types';
import data from './placeholder-images.json';

export const placeholderImages = data.placeholderImages;

export const users: User[] = [
  { id: 'user-1', name: 'Alex Doe', email: 'alex@example.com', avatarUrl: 'https://picsum.photos/seed/user1/100/100', role: 'client' },
  { id: 'user-2', name: 'Dr. Evelyn Reed', email: 'evelyn.reed@vet.com', avatarUrl: placeholderImages.find(p => p.id === 'vet-1')?.imageUrl!, role: 'vet' },
  { id: 'user-3', name: 'Dr. Samuel Green', email: 'sam.green@vet.com', avatarUrl: placeholderImages.find(p => p.id === 'vet-2')?.imageUrl!, role: 'vet' },
  { id: 'user-4', name: 'Admin', email: 'admin@petlink.com', avatarUrl: 'https://picsum.photos/seed/admin/100/100', role: 'admin' },
  { id: 'user-5', name: 'Jane Smith', email: 'jane@example.com', avatarUrl: 'https://picsum.photos/seed/user5/100/100', role: 'client' },
];

export const pets: Pet[] = [
  { id: 'pet-1', name: 'Buddy', species: 'Dog', breed: 'Golden Retriever', age: 5, avatarUrl: placeholderImages.find(p => p.id === 'pet-1')?.imageUrl!, ownerId: 'user-1' },
  { id: 'pet-2', name: 'Lucy', species: 'Cat', breed: 'Siamese', age: 3, avatarUrl: placeholderImages.find(p => p.id === 'pet-2')?.imageUrl!, ownerId: 'user-1' },
  { id: 'pet-3', name: 'Kiwi', species: 'Bird', breed: 'Parrot', age: 2, avatarUrl: placeholderImages.find(p => p.id === 'pet-3')?.imageUrl!, ownerId: 'user-5' },
];

export const appointments: Appointment[] = [
  {
    id: 'appt-1',
    pet: pets[0],
    vet: users[1],
    dateTime: new Date(new Date().setDate(new Date().getDate() + 3)),
    service: 'Annual Check-up',
    notes: 'Buddy seems healthy, just needs his annual vaccinations.',
    status: 'confirmed',
  },
  {
    id: 'appt-2',
    pet: pets[1],
    vet: users[1],
    dateTime: new Date(new Date().setDate(new Date().getDate() + 5)),
    service: 'Dental Cleaning',
    notes: 'Lucy has some tartar buildup on her molars.',
    status: 'pending',
  },
  {
    id: 'appt-3',
    pet: pets[2],
    vet: users[2],
    dateTime: new Date(new Date().setDate(new Date().getDate() + 7)),
    service: 'Nail Trim',
    notes: 'Kiwi\'s nails are getting a bit long and sharp.',
    status: 'pending',
  },
  {
    id: 'appt-4',
    pet: pets[0],
    vet: users[2],
    dateTime: new Date(new Date().setDate(new Date().getDate() - 10)),
    service: 'Vaccination',
    notes: 'Follow-up for rabies vaccine.',
    status: 'completed',
  },
];

export const clinics: Clinic[] = [
    { id: 'clinic-1', name: 'Happy Paws Veterinary', address: '123 Animal Lane, Petville', phone: '555-0101' },
    { id: 'clinic-2', name: 'The Urban Vet', address: '456 Critter Street, Metropolis', phone: '555-0102' },
];
