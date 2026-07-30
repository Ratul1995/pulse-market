const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 text-center">

        <h2 className="text-2xl md:text-3xl font-bold text-blue-400">
          📈 Pulse Market
        </h2>

        <p className="text-gray-300 text-sm md:text-base mt-4 max-w-3xl mx-auto leading-7">
          Built with React + TypeScript + Tailwind CSS + Express.js +
          Polygon API + OpenRouter AI
        </p>

        <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full my-5"></div>

        <p className="text-gray-500 text-xs md:text-sm">
          © 2026 Pulse Market. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;