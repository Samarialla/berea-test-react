export interface ICategory {
  id: number;
  name: string;
}

export interface IProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  images: string[];
  category?: ICategory;
  slug : string
}

export interface IProductCreate {
  title: string;
  price: number;
  description: string;
  images: string[];
  categoryId: number;
}
