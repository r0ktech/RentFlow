import { Property, Tenant, Payment, MaintenanceRequest, Notice } from '../types';

export const mockProperties: Property[] = [
  {
    id: 'prop_1',
    landlordId: 'usr_123',
    name: 'Greenway Apartments',
    address: '14 Admiralty Way, Lekki Phase 1, Lagos',
    type: 'Residential',
    totalUnits: 20,
    occupiedUnits: 18,
    createdAt: '2025-01-15T00:00:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'prop_2',
    landlordId: 'usr_123',
    name: 'Tech Haven Plaza',
    address: '8 Herbert Macaulay Way, Yaba, Lagos',
    type: 'Commercial',
    totalUnits: 10,
    occupiedUnits: 10,
    createdAt: '2024-11-05T00:00:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'prop_3',
    landlordId: 'usr_123',
    name: 'Sunset Villas',
    address: '42 Gana Street, Maitama, Abuja',
    type: 'Residential',
    totalUnits: 5,
    occupiedUnits: 3,
    createdAt: '2025-02-20T00:00:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800'
  }
];

export const mockTenants: Tenant[] = [
  {
    id: 'ten_101',
    userId: 'usr_456',
    propertyId: 'prop_1',
    unitId: 'unit_101',
    leaseStart: '2025-01-01',
    leaseEnd: '2025-12-31',
    status: 'Active',
    rentAmount: 2500000, // 2.5m NGN annual
    nextPaymentDue: '2026-01-01'
  },
  {
    id: 'ten_102',
    userId: 'usr_457',
    propertyId: 'prop_2',
    unitId: 'unit_c1',
    leaseStart: '2024-06-01',
    leaseEnd: '2026-05-31',
    status: 'Active',
    rentAmount: 5000000,
    nextPaymentDue: '2025-06-01'
  },
  {
    id: 'ten_103',
    userId: 'usr_458',
    propertyId: 'prop_1',
    unitId: 'unit_105',
    leaseStart: '2025-03-01',
    leaseEnd: '2026-02-28',
    status: 'Pending',
    rentAmount: 2500000,
    nextPaymentDue: '2025-03-01'
  }
];

export const mockPayments: Payment[] = [
  {
    id: 'pay_001',
    tenantId: 'ten_101',
    propertyId: 'prop_1',
    amount: 2500000,
    date: '2025-01-02T10:30:00Z',
    status: 'Completed',
    method: 'Bank Transfer',
    reference: 'TRX_849302_2025'
  },
  {
    id: 'pay_002',
    tenantId: 'ten_102',
    propertyId: 'prop_2',
    amount: 5000000,
    date: '2024-05-28T14:15:00Z',
    status: 'Completed',
    method: 'Card',
    reference: 'PAYSTACK_293847'
  },
  {
    id: 'pay_003',
    tenantId: 'ten_103',
    propertyId: 'prop_1',
    amount: 2500000,
    date: '2025-03-01T09:00:00Z',
    status: 'Pending',
    method: 'Bank Transfer',
    reference: 'TRX_PENDING_01'
  }
];

export const mockMaintenance: MaintenanceRequest[] = [
  {
    id: 'req_1',
    tenantId: 'ten_101',
    propertyId: 'prop_1',
    unitId: 'unit_101',
    title: 'AC Not Cooling',
    description: 'The master bedroom AC blows warm air after 30 minutes of running.',
    status: 'Open',
    priority: 'Medium',
    createdAt: '2026-05-08T08:00:00Z'
  },
  {
    id: 'req_2',
    tenantId: 'ten_102',
    propertyId: 'prop_2',
    unitId: 'unit_c1',
    title: 'Leaking Faucet in Restroom',
    description: 'Continuous dripping causing water waste and wet floors.',
    status: 'In Progress',
    priority: 'Low',
    createdAt: '2026-05-07T11:20:00Z'
  }
];
