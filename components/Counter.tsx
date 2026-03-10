'use client';

import { useState } from 'react';
import Button from './Button';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 text-center">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Counter</h2>
      <div className="text-4xl font-bold text-blue-600 mb-6">{count}</div>
      <div className="flex gap-3 justify-center">
        <Button onClick={() => setCount(count - 1)} variant="secondary">
          Decrease
        </Button>
        <Button onClick={() => setCount(0)} variant="danger">
          Reset
        </Button>
        <Button onClick={() => setCount(count + 1)} variant="primary">
          Increase
        </Button>
      </div>
    </div>
  );
}