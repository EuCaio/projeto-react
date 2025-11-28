export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  category: 'Personal' | 'Work';
  createdAt: string;
}

export type ContactFormData = Omit<Contact, 'id' | 'createdAt'>;
