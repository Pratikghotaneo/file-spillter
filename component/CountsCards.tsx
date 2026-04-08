"use client";

export default function CountsCards({ counts }: any) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {Object.entries(counts).map(([key, value]: [string, any]) => (
        <div
          key={key}
          className="bg-gray-800 p-4 rounded-xl"
        >
          <p className="text-gray-400 text-sm">{key}</p>
          <p className="text-xl font-bold">{value}</p>
        </div>
      ))}
    </div>
  );
}