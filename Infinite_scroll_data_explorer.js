
import { useEffect, useState } from "react";

function InfiniteScroll() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);

      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=10`
        );

        const data = await response.json();
        setItems(prev => [...prev, ...data]);
      } catch {
        console.error("Unable to load posts");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [page]);

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 100 &&
        !loading
      ) {
        setPage(prev => prev < 10 ? prev + 1 : prev);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading]);

  return (
    <div>
      <h2>Infinite Scroll Explorer</h2>

      {items.map(item => (
        <article key={item.id}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
          <hr />
        </article>
      ))}

      {loading && <p>Loading more posts...</p>}
      {page === 10 && !loading && <p>All posts loaded!</p>}
    </div>
  );
}

export default InfiniteScroll;
