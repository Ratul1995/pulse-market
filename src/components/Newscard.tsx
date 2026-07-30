import type { News } from "../types/news";

interface Props {
  news: News;
}

const NewsCard = ({ news }: Props) => {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full">

      {/* News Image */}
      <img
        src={
          news.image_url ||
          "https://placehold.co/600x300?text=No+Image"
        }
        alt={news.title}
        className="w-full h-48 sm:h-52 md:h-56 object-cover"
        onError={(e) => {
          e.currentTarget.src =
            "https://placehold.co/600x300?text=No+Image";
        }}
      />

      {/* Card Content */}
      <div className="p-4 md:p-5 flex flex-col flex-1">

        <h2 className="text-lg md:text-xl font-bold mb-3 line-clamp-2">
          {news.title}
        </h2>

        <p className="text-gray-600 text-sm md:text-base mb-4 line-clamp-4 flex-1">
          {news.description || "No description available."}
        </p>

        <div className="mb-4 space-y-1">

          <p className="text-xs md:text-sm text-gray-500 break-words">
            <strong>Publisher:</strong>{" "}
            {news.publisher?.name || "Unknown"}
          </p>

          <p className="text-xs md:text-sm text-gray-500">
            {new Date(news.published_utc).toLocaleDateString()}
          </p>

        </div>

        <a
          href={news.article_url}
          target="_blank"
          rel="noreferrer"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-3 rounded-lg font-semibold transition duration-200"
        >
          Read Full Article →
        </a>

      </div>

    </div>
  );
};

export default NewsCard;