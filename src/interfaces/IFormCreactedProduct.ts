import { IProductCreate } from "./interfaces";

export interface IFormCreactedProduct {
   show: boolean;
   onClose: () => void;
   onSave: (data: IProductCreate) => void;
}