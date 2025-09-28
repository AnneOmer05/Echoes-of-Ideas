import { useContext } from "react";
import Card from "./Card";
import styles from "./CardsSection.module.css";
import { PostsContext } from "./PostsContext";
import { motion, AnimatePresence } from "framer-motion";

function CardsSection() {
  const { paginatedPosts, searchQuery, topRef } = useContext(PostsContext);

  return (
    <>
      {paginatedPosts.length === 0 && searchQuery ? (
        <div className={styles.noPosts}>
          No posts found for "{searchQuery}" :(
        </div>
      ) : (
        <div ref={topRef} className={styles.cardsContainer}>
          <AnimatePresence mode="sync">
            {paginatedPosts.map((post) => (
              <motion.div
                key={post.id}
                exit={{ opacity: 0, y: -30 }} //
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <Card post={post} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </>
  );
}

export default CardsSection;
