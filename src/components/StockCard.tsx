import { useNavigate } from "react-router-dom";
import type { Stock } from "../types/stock";
import { addWatchlist } from "../services/watchlist";

interface Props {
  stock: Stock;
}

const StockCard = ({ stock }: Props) => {
  const navigate = useNavigate();

  const handleWatchlist = () => {
    addWatchlist({
      ticker: stock.ticker,
      name: stock.name,
      market: stock.market,
      exchange: stock.primary_exchange,
    });

    alert(`${stock.ticker} added to Watchlist`);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-5 md:p-6 w-full">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-5">

        <div className="flex-1 text-center sm:text-left">

          <h2 className="text-xl md:text-2xl font-bold break-words">
            {stock.name}
          </h2>

          <p className="text-gray-500 mt-1 text-sm md:text-base">
            {stock.ticker}
          </p>

          <div className="mt-4 space-y-2 text-sm md:text-base">

            <p>
              <strong>Market:</strong> {stock.market}
            </p>

            <p>
              <strong>Exchange:</strong> {stock.primary_exchange}
            </p>

          </div>

        </div>

        <div className="text-5xl">
          📈
        </div>

      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 mt-6">

        <button
          onClick={() => navigate(`/stock/${stock.ticker}`)}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
        >
          View Details
        </button>

        <button
          onClick={handleWatchlist}
          className="w-full sm:w-auto bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold transition"
        >
          ⭐ Add
        </button>

      </div>

    </div>
  );
};

export default StockCard;