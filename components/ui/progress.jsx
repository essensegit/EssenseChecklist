export function Progress({ value }) {
  return (
    <div className="w-full bg-gray-300 h-3 rounded-xl overflow-hidden">
      <div
        className="h-full bg-green-600 transition-all"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}