import { useContext } from "react";
import styles from "./Pagination.module.css";
import { PostsContext } from "./PostsContext";
function Pagination() {
  const { setcurrentPage, currentPage, totalPages, scrollToTop } =
    useContext(PostsContext);

  return (
    <div className={styles.paginationContainer}>
      <button
        className={styles.btn}
        onClick={() => {
          setcurrentPage((prev) => Math.max(prev - 1, 1));
          scrollToTop();
        }}
        disabled={currentPage === 1}
      >
        &lt; Prevous{" "}
      </button>

      {(() => {
        const totalPagesArr = [...Array(totalPages)];
        const BtnPerPage = 3;
        const groupIndex = Math.floor((currentPage - 1) / BtnPerPage);
        const startPage = groupIndex * BtnPerPage + 1;
        const endPage = Math.min(startPage + BtnPerPage - 1, totalPages);

        return totalPagesArr.slice(startPage - 1, endPage).map((_, i) => {
          const pageNumber = startPage + i;
          return (
            <button
              key={pageNumber}
              className={`${styles.btnNumber} ${
                currentPage === pageNumber ? styles.btnActive : ""
              }`}
              onClick={() => {
                setcurrentPage(pageNumber);
                scrollToTop();
              }}
            >
              {pageNumber}
            </button>
          );
        });
      })()}

      <button
        className={styles.btn}
        onClick={() => {
          setcurrentPage((prev) => Math.min(prev + 1, totalPages));
          scrollToTop();
        }}
        disabled={currentPage === totalPages}
      >
        Next &gt;{" "}
      </button>
    </div>
  );
}

export default Pagination;
