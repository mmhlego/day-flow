interface PersonChipProps {
  name: string;
  color: string;
  selected?: boolean;
  onToggle?: () => void;
}

export default function PersonChip({
  name,
  color,
  selected,
  onToggle,
}: PersonChipProps) {
  const isSelectable = onToggle !== undefined;

  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={!isSelectable}
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
        isSelectable
          ? `cursor-pointer border ${
              selected
                ? "border-gray-400 bg-gray-700 text-gray-100"
                : "border-gray-700 bg-gray-800 text-gray-300 hover:border-gray-600"
            }`
          : "border border-gray-700 bg-gray-800 text-gray-300 cursor-default"
      }`}
    >
      <span
        className="inline-block w-2.5 h-2.5 rounded-full shrink-0"
        style={{ backgroundColor: color }}
      />
      <span className="truncate max-w-[80px]">{name}</span>
    </button>
  );
}
