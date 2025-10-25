import axios, { AxiosInstance } from 'axios';
import { IProduct } from '@/types/IProduct';

const api: AxiosInstance = axios.create({
  baseURL: 'https://fakestoreapi.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function fetchProducts(endpoint: string): Promise<IProduct[]> {
  try {
    const response = await api.get<IProduct[]>(endpoint);

    return response.data;
  } catch (error) {
    console.log(error);
    throw new Error('Não foi possível encontrar nenhum produto!');
  }
}

export async function fetchCategories(endpoint: string): Promise<string[]> {
  try {
    const response = await api.get<string[]>(endpoint);

    return response.data;
  } catch (error) {
    console.log(error);
    throw new Error('Não foi possível encontrar nenhuma categoria!');
  }
}
