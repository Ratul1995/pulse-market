const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] w-full py-10">

      <div className="h-12 w-12 md:h-16 md:w-16 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>

      <p className="mt-5 text-gray-600 text-base md:text-lg font-medium">
        Loading...
      </p>

    </div>
  );
};

export default Loader;