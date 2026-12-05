import { AxiosInstance } from 'axios';
import { Product } from '../../types/product';

export const createCatalogApi = (api: AxiosInstance) => ({
  getProductsByCity: (city: string, isEggless?: boolean) =>
    api.get<Product[]>('/api/v1/products', { params: { city, isEggless } }).then(r => r.data),

  getProductBySlug: (slug: string, city: string) =>
    api.get<Product>(`/api/v1/products/${slug}`, { params: { city } }).then(r => r.data),
});

export * from '../../types/product';
