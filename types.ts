
export type Operation = 'multiply' | 'divide';

export interface CurrencyConfig {
  id: string;
  code: string;
  name: string;
  flag: string;
  rate: number;
  operation: Operation;
}

export interface CurrencyInputState {
  [id: string]: string;
}
