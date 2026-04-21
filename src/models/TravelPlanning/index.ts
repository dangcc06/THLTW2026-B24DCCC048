// Destination Model
export interface Destination {
  id: string;
  name: string;
  description: string;
  image: string;
  type: 'beach' | 'mountain' | 'city' | 'historical' | 'nature';
  location: string;
  rating: number;
  reviewCount: number;
  viewingTime: number; // in hours
  foodCost: number; // per person per day
  accommodationCost: number; // per night per person
  transportationCost: number; // estimated
  bestSeason: string;
  attractions: string[];
}

// Itinerary Model
export interface ItineraryDay {
  day: number;
  destinationId: string;
  destination?: Destination;
  activities: string[];
  travelTime?: number; // minutes
  travelCost?: number;
}

export interface Itinerary {
  id: string;
  userId: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  days: ItineraryDay[];
  totalBudget: number;
  actualSpend: number;
  budgetDetails: BudgetDetail[];
  createdAt: string;
  updatedAt: string;
}

// Budget Model
export interface BudgetDetail {
  category: 'food' | 'accommodation' | 'transportation' | 'attractions' | 'shopping' | 'other';
  estimated: number;
  actual: number;
  currency: string;
}

export interface BudgetSummary {
  itineraryId: string;
  totalBudget: number;
  totalSpend: number;
  remaining: number;
  byCategory: BudgetDetail[];
  isOverBudget: boolean;
  overBudgetAmount?: number;
}

// Statistics Model
export interface TravelStatistics {
  totalItineraries: number;
  totalUsers: number;
  totalRevenue: number;
  popularDestinations: DestinationStats[];
  monthlyData: MonthlyData[];
  spendingByCategory: SpendingByCategory[];
}

export interface DestinationStats {
  destinationId: string;
  destinationName: string;
  count: number;
  totalVisitors: number;
  averageRating: number;
}

export interface MonthlyData {
  month: string;
  itinerariesCreated: number;
  totalRevenue: number;
}

export interface SpendingByCategory {
  category: string;
  amount: number;
  percentage: number;
}
