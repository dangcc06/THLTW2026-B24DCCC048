export interface StudyItem {
  id: string;
  subject: string;
  datetime: string;
  duration: number; 
  content: string;
  note?: string;
}

export interface Goal {
  id: string;
  subject?: string; 
  month: string; 
  targetHours: number;
}

export interface BTH2Data {
  items: StudyItem[];
  goals: Goal[];
}

const STORAGE_KEY = 'BTH2_DATA';

export const getData = (): BTH2Data => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        items: parsed.items || [],
        goals: parsed.goals || [],
      };
    }
  } catch {}

  const defaultData: BTH2Data = {
    items: [],
    goals: [],
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
  return defaultData;
};

export const saveData = (data: BTH2Data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};