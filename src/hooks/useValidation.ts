import { useState } from 'react';

interface ValidationRules {
  [key: string]: (value: any) => string | null;
}

export function useValidation<T>(rules: ValidationRules) {
  const [errors, setErrors] = useState<{ [key: string]: string | null }>({});

  const validate = (values: T) => {
    const newErrors: { [key: string]: string | null } = {};
    for (const key in rules) {
      const error = rules[key](values[key]);
      if (error) newErrors[key] = error;
    }
    setErrors(newErrors);
    return newErrors;
  };

  return { errors, validate };
}
