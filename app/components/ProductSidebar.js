"use client";

export default function ProductSidebar({
  categories,
  selected,
  onSelect,
  isOpen,
  onClose,
}) {

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:block w-64 pr-6 border-r border-gray-200">
        <h3 className="text-lg font-bold uppercase tracking-wide text-black mb-6">
          Shop By
        </h3>

        <ul className="space-y-4">
          {categories.map((cat) => (
            <li
              key={cat}
              onClick={() => onSelect(cat)}
              className={`cursor-pointer text-sm transition ${
                selected === cat
                  ? "text-red-600 font-bold"
                  : "text-black hover:text-red-600"
              }`}
            >
              {cat}
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/30"
            onClick={onClose}
          ></div>

          {/* Drawer */}
          <div className="relative bg-white w-72 h-full p-6 shadow-xl">
            <h3 className="text-lg font-bold uppercase tracking-wide text-black mb-6">
              Shop By
            </h3>

            <ul className="space-y-4">
              {categories.map((cat) => (
                <li
                  key={cat}
                  onClick={() => onSelect(cat)}
                  className={`cursor-pointer text-sm transition ${
                    selected === cat
                      ? "text-red-600 font-bold"
                      : "text-black hover:text-red-600"
                  }`}
                >
                  {cat}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
