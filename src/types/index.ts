export type Role = 'LANDLORD' | 'TENANT';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  phone?: string;
}

export interface Property {
  id: string;
  landlordId: string;
  name: string;
  address: string;
  type: 'Residential' | 'Commercial';
  totalUnits: number;
  occupiedUnits: number;
  imageUrl?: string;
  createdAt: string;
}

export interface Unit {
  id: string;
  propertyId: string;
  unitNumber: string;
  rentAmount: number;
  isOccupied: boolean;
  bedrooms: number;
  bathrooms: number;
}

export interface Tenant {
  id: string;
  userId: string;
  propertyId: string;
  unitId: string;
  leaseStart: string;
  leaseEnd: string;
  status: 'Active' | 'Past' | 'Pending';
  rentAmount: number;
  nextPaymentDue: string;
}

export interface Payment {
  id: string;
  tenantId: string;
  propertyId: string;
  amount: number;
  date: string;
  status: 'Completed' | 'Pending' | 'Failed';
  method: 'Card' | 'Bank Transfer' | 'Cash';
  receiptUrl?: string;
  reference: string;
}

export interface MaintenanceRequest {
  id: string;
  tenantId: string;
  propertyId: string;
  unitId: string;
  title: string;
  description: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  priority: 'Low' | 'Medium' | 'High';
  createdAt: string;
  images?: string[];
}

export interface Notice {
  id: string;
  senderId: string;
  receiverId: string;
  title: string;
  message: string;
  date: string;
  isRead: boolean;
  type: 'Reminder' | 'Announcement' | 'Warning';
}
