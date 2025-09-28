import { useContext } from "react";
import styles from "./FilterAndSearch.module.css";
import { PostsContext } from "./PostsContext";
function FilterAndSearch() {
  const {
    selectedFilter,
    setSelectedFilter,
    setcurrentPage,
    searchQuery,
    setSearchQuery,
    scrollToTop,
  } = useContext(PostsContext);
  function handleClick(e) {
    setSelectedFilter(e.target.value);
    setcurrentPage(1);
    scrollToTop();
  }
  function handleSearch(e) {
    setSearchQuery(e.target.value);
    setcurrentPage(1);
    scrollToTop();
  }
  return (
    <div className={styles.container}>
      <button
        className={`${styles.btn}  ${
          selectedFilter === "All" ? styles.active : ""
        }`}
        onClick={handleClick}
        value="All"
      >
        All
      </button>
      <button
        className={`${styles.btn}  ${
          selectedFilter === "Lifestyle" ? styles.active : ""
        }`}
        value="Lifestyle"
        onClick={handleClick}
      >
        Lifestyle
      </button>
      <button
        className={`${styles.btn}  ${
          selectedFilter === "Travel" ? styles.active : ""
        }`}
        value="Travel"
        onClick={handleClick}
      >
        Travel
      </button>
      <button
        className={`${styles.btn}  ${
          selectedFilter === "Tech" ? styles.active : ""
        }`}
        value="Tech"
        onClick={handleClick}
      >
        Tech
      </button>
      <input
        type="text"
        placeholder="Search.."
        className={styles.search}
        onChange={handleSearch}
        value={searchQuery}
      />
    </div>
  );
}

export default FilterAndSearch;
