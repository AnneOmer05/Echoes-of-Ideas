import "./App.css";

import CardsSection from "./CardsSection";
import FilterAndSearch from "./FilterAndSearch";
import Header from "./Header";
import Pagination from "./Pagination";
import { PostProvider } from "./PostsContext";

function App() {
  return (
    <PostProvider>
      <Header />
      <FilterAndSearch />
      <CardsSection />
      <Pagination />
    </PostProvider>
  );
}

export default App;
