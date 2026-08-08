import { useState } from 'react';

export function useLearningFlow() {
  const [level, setLevel] = useState('beginner');

  return { level, setLevel };
}
