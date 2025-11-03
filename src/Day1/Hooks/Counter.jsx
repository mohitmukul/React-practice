import { useState } from "react";

export function Counter(){

    const [count,setCount]=useState(0);

    return (
  <div className="flex flex-col items-center justify-center gap-4 p-6 bg-white rounded-lg shadow-md w-64">
    <p className="text-3xl font-bold text-gray-800">{count}</p>

    <div className="flex gap-2">
      <button
        onClick={() => setCount(c => c + 1)}
        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
      >
        Increase
      </button>

      <button
        onClick={() => setCount(c => c - 1)}
        className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
      >
        Decrease
      </button>
    </div>

    <button
      onClick={() => setCount(0)}
      className="cursor-pointer text-sm bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md transition"
    >
      Reset
    </button>
  </div>
);
}