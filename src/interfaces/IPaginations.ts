export interface IPaginations {
  offset: number; 
  limit: number; 
  total: number; 
  currentLength: number; 
  onPrev: () => void;
  onNext: () => void;
}