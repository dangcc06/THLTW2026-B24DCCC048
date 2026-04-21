import type { Destination, Itinerary, BudgetSummary, TravelStatistics } from '@/models/TravelPlanning';
import { request } from 'umi';

// Destination API
export async function queryDestinations(params?: {
  type?: string;
  sortBy?: string;
  page?: number;
  pageSize?: number;
}): Promise<{
  data: Destination[];
  total: number;
}> {
  return request('/api/destinations', {
    method: 'GET',
    params,
  });
}

export async function getDestination(id: string): Promise<Destination> {
  return request(`/api/destinations/${id}`, {
    method: 'GET',
  });
}

export async function addDestination(data: Destination): Promise<Destination> {
  return request('/api/destinations', {
    method: 'POST',
    data,
  });
}

export async function updateDestination(id: string, data: Partial<Destination>): Promise<Destination> {
  return request(`/api/destinations/${id}`, {
    method: 'PUT',
    data,
  });
}

export async function deleteDestination(id: string): Promise<void> {
  return request(`/api/destinations/${id}`, {
    method: 'DELETE',
  });
}

// Itinerary API
export async function queryItineraries(params?: {
  userId?: string;
  page?: number;
  pageSize?: number;
}): Promise<{
  data: Itinerary[];
  total: number;
}> {
  return request('/api/itineraries', {
    method: 'GET',
    params,
  });
}

export async function getItinerary(id: string): Promise<Itinerary> {
  return request(`/api/itineraries/${id}`, {
    method: 'GET',
  });
}

export async function addItinerary(data: Omit<Itinerary, 'id' | 'createdAt' | 'updatedAt'>): Promise<Itinerary> {
  return request('/api/itineraries', {
    method: 'POST',
    data,
  });
}

export async function updateItinerary(id: string, data: Partial<Itinerary>): Promise<Itinerary> {
  return request(`/api/itineraries/${id}`, {
    method: 'PUT',
    data,
  });
}

export async function deleteItinerary(id: string): Promise<void> {
  return request(`/api/itineraries/${id}`, {
    method: 'DELETE',
  });
}

// Budget API
export async function getBudgetSummary(itineraryId: string): Promise<BudgetSummary> {
  return request(`/api/budgets/${itineraryId}`, {
    method: 'GET',
  });
}

export async function updateBudget(itineraryId: string, data: Partial<BudgetSummary>): Promise<BudgetSummary> {
  return request(`/api/budgets/${itineraryId}`, {
    method: 'PUT',
    data,
  });
}

// Statistics API
export async function getTravelStatistics(): Promise<TravelStatistics> {
  return request('/api/statistics', {
    method: 'GET',
  });
}

export async function getMonthlyStatistics(year?: number): Promise<any> {
  return request('/api/statistics/monthly', {
    method: 'GET',
    params: { year },
  });
}

export async function getDestinationStatistics(): Promise<any> {
  return request('/api/statistics/destinations', {
    method: 'GET',
  });
}

export async function getSpendingStatistics(): Promise<any> {
  return request('/api/statistics/spending', {
    method: 'GET',
  });
}
