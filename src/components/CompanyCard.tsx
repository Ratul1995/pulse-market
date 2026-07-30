import type { Company } from "../types/company";

interface Props {
  company: Company;
}

const CompanyCard = ({ company }: Props) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-4 md:p-8 w-full">

      {/* Header */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6">

        <img
          src={`${company.branding.logo_url}?apiKey=_6AZ6VJVM2bJfpNNtFuAoQQKQeek8_68`}
          alt={company.name}
          className="w-24 h-24 md:w-28 md:h-28 object-contain border rounded-lg p-2 bg-white"
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/100x100?text=Logo";
          }}
        />

        <div className="text-center md:text-left">

          <h1 className="text-2xl md:text-4xl font-bold break-words">
            {company.name}
          </h1>

          <p className="text-gray-500 text-base md:text-lg mt-2">
            {company.ticker}
          </p>

          <span
            className={`inline-block mt-3 px-4 py-1 rounded-full text-white text-sm ${
              company.active
                ? "bg-green-600"
                : "bg-red-600"
            }`}
          >
            {company.active ? "Active" : "Inactive"}
          </span>

        </div>

      </div>

      {/* Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">

        {/* Left */}

        <div className="bg-gray-50 rounded-lg p-5 space-y-3">

          <p><strong>Exchange :</strong> {company.primary_exchange}</p>

          <p><strong>Market :</strong> {company.market}</p>

          <p><strong>Type :</strong> {company.type}</p>

          <p><strong>Locale :</strong> {company.locale}</p>

          <p><strong>Currency :</strong> {company.currency_name}</p>

          <p><strong>Industry :</strong> {company.sic_description}</p>

          <p><strong>SIC Code :</strong> {company.sic_code}</p>

          <p>
            <strong>Employees :</strong>{" "}
            {company.total_employees.toLocaleString()}
          </p>

          <p><strong>Phone :</strong> {company.phone_number}</p>

          <p><strong>Listed :</strong> {company.list_date}</p>

          <p><strong>Ticker Root :</strong> {company.ticker_root}</p>

        </div>

        {/* Right */}

        <div className="bg-gray-50 rounded-lg p-5 space-y-4">

          <div>

            <p className="text-2xl md:text-3xl font-bold text-blue-600 break-all">
              ${company.market_cap.toLocaleString()}
            </p>

            <p className="text-gray-500">
              Market Capitalization
            </p>

          </div>

          <hr />

          <div>

            <p className="font-semibold mb-2">
              Website
            </p>

            <a
              href={company.homepage_url}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 underline break-all"
            >
              {company.homepage_url}
            </a>

          </div>

          <hr />

          <p>
            <strong>CIK :</strong> {company.cik}
          </p>

          <div>

            <strong>Composite FIGI :</strong>

            <p className="break-all mt-1">
              {company.composite_figi}
            </p>

          </div>

          <div>

            <strong>Share Class FIGI :</strong>

            <p className="break-all mt-1">
              {company.share_class_figi}
            </p>

          </div>

          <p>
            <strong>Share Class Shares :</strong>{" "}
            {company.share_class_shares_outstanding.toLocaleString()}
          </p>

          <p>
            <strong>Weighted Shares :</strong>{" "}
            {company.weighted_shares_outstanding.toLocaleString()}
          </p>

          <p>
            <strong>Round Lot :</strong>{" "}
            {company.round_lot}
          </p>

        </div>

      </div>

      {/* Address */}

      <div className="mt-10">

        <h2 className="text-xl md:text-2xl font-bold mb-4">
          📍 Address
        </h2>

        <div className="bg-gray-100 rounded-lg p-5 break-words">

          <p>{company.address.address1}</p>

          <p>
            {company.address.city}, {company.address.state}
          </p>

          <p>{company.address.postal_code}</p>

        </div>

      </div>

      {/* Description */}

      <div className="mt-10">

        <h2 className="text-xl md:text-2xl font-bold mb-4">
          🏢 Company Description
        </h2>

        <div className="bg-gray-50 rounded-lg p-5">

          <p className="leading-7 text-gray-700 text-justify text-sm md:text-base">
            {company.description}
          </p>

        </div>

      </div>

    </div>
  );
};

export default CompanyCard;