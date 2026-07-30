interface Props {
  keyword: string;
  setKeyword: React.Dispatch<React.SetStateAction<string>>;
  onSearch: () => void;
}

const SearchBar = ({
  keyword,
  setKeyword,
  onSearch,
}: Props) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 w-full">

      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="Search AAPL, TSLA, NVDA..."
        className="w-full flex-1 border border-gray-300 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      />

      <button
        onClick={onSearch}
        className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition duration-200"
      >
        🔍 Search
      </button>

    </div>
  );
};

export default SearchBar;