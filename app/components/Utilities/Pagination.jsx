import React from "react";

const Pagination = ({ page, lastPage, setPage }) => {
  const scrollTop = () => {
    scrollTo({
      behavior: "smooth",
      top: 0,
    });
  };

  const handleNextPage = (event) => {
    setPage((prevState) => prevState + 1);
    scrollTop();
  };

  const handlePrevPage = (event) => {
    setPage((prevState) => prevState - 1);
    scrollTop();
  };

  return (
    <div className="flex justify-center items-center py-4 px-2 gap-4 text-dark">
      {page <= 1 ? null : (
        <button onClick={handlePrevPage} className="transition-all hover:text-accent cursor-pointer">
          Prev
        </button>
      )}

      <p>
        {page} of {lastPage}
      </p>

      <button onClick={handleNextPage} className="transition-all hover:text-accent cursor-pointer">
        Next
      </button>
    </div>
  );
};

export default Pagination;
