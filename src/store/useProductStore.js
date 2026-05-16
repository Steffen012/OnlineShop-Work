import { create } from 'zustand';
import axios from 'axios';

export const useProductStore = create((set, get) => ({
  // State товаров
  products: [],
  loading: false,
  error: null,
  total: 0,
  
  // Параметры фильтрации, поиска и пагинации
  limit: 12,
  skip: 0,
  searchQuery: '',
  sortBy: '', 
  order: 'asc',

  // Настройки интерфейса (сохраняются в LocalStorage)
  theme: localStorage.getItem('theme') || 'light',
  lang: localStorage.getItem('lang') || 'ru',

  // Изменение темы
  setTheme: (theme) => {
    localStorage.setItem('theme', theme);
    set({ theme });
  },
  
  // Изменение языка
  setLang: (lang) => {
    localStorage.setItem('lang', lang);
    set({ lang });
  },

  // Обновление параметров и автоматический перезапрос данных
  setQueryParams: (params) => {
    set((state) => ({ ...state, ...params }));
    get().fetchProducts();
  },

  // Асинхронный запрос к dummyjson.com
  fetchProducts: async () => {
    set({ loading: true, error: null });
    const { limit, skip, searchQuery, sortBy, order } = get();
    
    // Формируем URL в зависимости от наличия поискового запроса
    let url = 'https://dummyjson.com/products';
    if (searchQuery) {
      url += `/search?q=${searchQuery}&limit=${limit}&skip=${skip}`;
    } else {
      url += `?limit=${limit}&skip=${skip}`;
    }

    // Добавляем сортировку, если она выбрана
    if (sortBy) {
      url += `&sortBy=${sortBy}&order=${order}`;
    }

    try {
      const response = await axios.get(url);
      set({ 
        products: response.data.products || [], 
        total: response.data.total || 0, 
        loading: false 
      });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  }
}));