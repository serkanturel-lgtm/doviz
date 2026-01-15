
import { CurrencyConfig } from './types';

export const DEFAULT_CURRENCIES: CurrencyConfig[] = [
  { id: '1', code: 'TRY', name: 'Turkish Lira', flag: '🇹🇷', rate: 30.85, operation: 'divide' },
  { id: '2', code: 'EUR', name: 'Euro', flag: '🇪🇺', rate: 1.08, operation: 'multiply' },
  { id: '3', code: 'GBP', name: 'British Pound', flag: '🇬🇧', rate: 1.26, operation: 'multiply' },
  { id: '4', code: 'SAR', name: 'Saudi Riyal', flag: '🇸🇦', rate: 3.75, operation: 'divide' },
  { id: '5', code: 'KWD', name: 'Kuwaiti Dinar', flag: '🇰🇼', rate: 3.24, operation: 'multiply' },
  { id: '6', code: 'JPY', name: 'Japanese Yen', flag: '🇯🇵', rate: 150.2, operation: 'divide' },
  { id: '7', code: 'AED', name: 'UAE Dirham', flag: '🇦🇪', rate: 3.67, operation: 'divide' },
  { id: '8', code: 'RUB', name: 'Russian Ruble', flag: '🇷🇺', rate: 92.5, operation: 'divide' },
  { id: '9', code: 'CHF', name: 'Swiss Franc', flag: '🇨🇭', rate: 1.13, operation: 'multiply' },
  { id: '10', code: 'AUD', name: 'Australian Dollar', flag: '🇦🇺', rate: 0.65, operation: 'multiply' },
];

export const ADMIN_PASSWORD = 'admin'; // You can change this to your preferred default
export const STORAGE_KEY = 'currency_pro_app_state';
