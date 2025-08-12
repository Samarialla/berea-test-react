import axios from './axios';
import { IProduct, IProductCreate } from '../interfaces/interfaces';

export const fetchProducts = async (offset = 0, limit = 10) => {
  const res = await axios.get(`/products/?offset=${offset}&limit=${limit}`);
  return res.data as IProduct[];
};

export const fetchProduct = async (id: number) => {
  const res = await axios.get(`/products/${id}`);
  return res.data as IProduct;
};

export const createProduct = async (payload: IProductCreate) => {
  // Platzi fake API may not persist; simulate by returning payload with id
  const res = await axios.post('/products/', payload);
  return res.data as IProduct;
};

export const deleteProductApi = async (id: number) => {
  const res = await axios.delete(`/products/${id}`);
  return res.data;
};

export const fetchRelatedProducts = async (slug: string) => {
  const res = await axios.get(`/products/slug/${slug}/related`);
  return res.data;
};
