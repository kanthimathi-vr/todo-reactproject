const TodoFilter = ({ filter, setFilter }) => {
  const filters = ["All", "Active", "Completed"];

  return (
    <div className="flex justify-center gap-4 mb-4">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className={`px-4 py-1 rounded ${
            filter === f
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
};

export default TodoFilter;
