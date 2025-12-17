const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export type Meal = {
  idMeal: string;
  strMeal: string;
  strCategory: string | null;
  strMealThumb: string;
  strInstructions?: string;
  [key: string]: any;
};

type MealsResponse = {
  meals: Meal[] | null;
};

async function fetchJson<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${endpoint}`);
  if (!res.ok) {
    throw new Error('Failed to fetch');
  }
  return res.json() as Promise<T>;
}

export async function searchMeals(query: string): Promise<Meal[]> {
  if (!query.trim()) {
    return [];
  }
  const data = await fetchJson<MealsResponse>(`/search.php?s=${encodeURIComponent(query)}`);
  return data.meals ?? [];
}

export async function getMealById(id: string): Promise<Meal | null> {
  const data = await fetchJson<MealsResponse>(`/lookup.php?i=${encodeURIComponent(id)}`);
  return data.meals?.[0] ?? null;
}

export type Category = {
  strCategory: string;
};

type CategoriesResponse = {
  categories: Category[];
};

export async function getCategories(): Promise<Category[]> {
  const data = await fetchJson<CategoriesResponse>('/list.php?c=list');
  return data.categories ?? [];
}

export async function getMealsByCategory(category: string): Promise<Meal[]> {
  const data = await fetchJson<MealsResponse>(`/filter.php?c=${encodeURIComponent(category)}`);
  return data.meals ?? [];
}

export async function getRandomMeals(count: number = 10): Promise<Meal[]> {
  const promises = Array.from({length: count}, () =>
    fetchJson<MealsResponse>('/random.php'),
  );
  const results = await Promise.all(promises);
  return results.map(r => r.meals?.[0]).filter((m): m is Meal => m !== undefined);
}


