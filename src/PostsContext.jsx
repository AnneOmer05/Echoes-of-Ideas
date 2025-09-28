import { createContext, useRef, useState } from "react";
import BlogPosts from "../public/BlogsData";

const PostsContext = createContext();
const BLOGS_PER_PAGE = 6;

function PostProvider({ children }) {
  const [posts, setPosts] = useState(BlogPosts);
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setcurrentPage] = useState(1);

  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      selectedFilter === "All" || post.category === selectedFilter;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const indexOfLast = currentPage * BLOGS_PER_PAGE;
  const indexOfFirst = indexOfLast - BLOGS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredPosts.length / BLOGS_PER_PAGE);
  const topRef = useRef(null);
  const scrollToTop = () => {
    if (topRef.current) {
      const y =
        topRef.current.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <PostsContext.Provider
      value={{
        currentPage,
        paginatedPosts,
        filteredPosts,
        selectedFilter,
        setSelectedFilter,
        setcurrentPage,
        totalPages,
        searchQuery,
        setSearchQuery,
        topRef,
        scrollToTop,
      }}
    >
      {children}
    </PostsContext.Provider>
  );
}

export { PostProvider, PostsContext };
