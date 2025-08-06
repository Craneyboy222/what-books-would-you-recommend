import winston from 'winston';

export const formatCurrency = (amount: number, currency: string): string => {
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
  } catch (error) {
    winston.error('Error formatting currency:', error);
    throw new Error('Currency formatting failed');
  }
};

export const parseCurrency = (value: string): number => {
  try {
    const parsedValue = parseFloat(value.replace(/[^0-9.-]+/g, ''));
    if (isNaN(parsedValue)) throw new Error('Invalid currency format');
    return parsedValue;
  } catch (error) {
    winston.error('Error parsing currency:', error);
    throw new Error('Currency parsing failed');
  }
};