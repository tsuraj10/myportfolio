import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Search, X } from "lucide-react";
import { Link } from "react-router-dom";

const blogPosts = [
  {
    id: 1,
    title: "Messi: The Maestro of Modern Football",
    excerpt:
      "A look at Lionel Messi's remarkable journey, from Rosario to Barcelona and Argentina's 2022 World Cup triumph.",
    content: `Lionel Messi, often hailed as the greatest footballer of all time, has left an indelible mark on the sport with his unmatched skill, vision, and humility. Born in Rosario, Argentina, in 1987, Messi's journey began with humble roots and a passion for the game that defied all odds - including a growth hormone deficiency diagnosed at a young age.

After joining FC Barcelona at just 13, Messi quickly rose through the ranks to become the club's all-time top scorer. With Barcelona, he won 10 La Liga titles, 4 Champions League trophies, and 7 Ballon d'Or awards - an unprecedented feat. His dazzling dribbles, pinpoint passes, and clutch goals became the hallmark of a generation.

In 2021, Messi made an emotional move to Paris Saint-Germain and later brought glory to Argentina by winning the 2022 FIFA World Cup - fulfilling a lifelong dream and cementing his legacy on the global stage.

More than just a footballer, Messi is a symbol of perseverance, brilliance, and grace. His story continues to inspire millions around the world, reminding us that greatness is achieved not only with talent, but with heart.`,
    date: "May 18, 2025",
    tone: "sand",
    image: null,
    sourceDocument: "oxlCIqArUSwsCYWKnQV9",
  },
  {
    id: 2,
    title: "Discovering Tamakoshi: Nepal's Lifeline River",
    excerpt:
      "Exploring the natural beauty and national importance of the Tamakoshi River and Nepal's largest hydropower project.",
    content: `Tamakoshi, one of Nepal's prominent rivers, flows with both natural beauty and national importance. Originating from the Tibetan plateau and coursing through the rugged terrains of Dolakha district, Tamakoshi is a vital water source and a powerhouse for Nepal's hydropower development.

The name "Tamakoshi" means "river of copper," symbolizing its value and the resources it carries. It is most renowned for the Upper Tamakoshi Hydropower Project - Nepal's largest, with a capacity of 456 megawatts. This project not only boosts the country's energy independence but also paves the way for economic growth and development in the region.

Beyond electricity, Tamakoshi nurtures agriculture, supports biodiversity, and draws adventure seekers for rafting and trekking. As Nepal embraces sustainability, rivers like Tamakoshi stand at the heart of the nation's progress - flowing with potential, purpose, and pride.`,
    date: "May 18, 2025",
    tone: "mint",
    image: null,
    sourceDocument: "uGwCtPBne7zHD6msWyAX",
  },
];

const ProjectBlogPage = () => {
  const [posts, setPosts] = useState(() =>
    blogPosts.map((post) => {
      try {
        return { ...post, image: window.localStorage.getItem(`blog-cover-${post.sourceDocument}`) };
      } catch {
        return post;
      }
    }),
  );
  const [query, setQuery] = useState("");
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadCoverImages = async () => {
      const loadedPosts = await Promise.all(
        blogPosts.map(async (post) => {
          try {
            const response = await fetch(
              `https://firestore.googleapis.com/v1/projects/blog-ad1f7/databases/(default)/documents/blogs/${post.sourceDocument}`,
            );
            if (!response.ok) return { ...post, image: null };

            const document = await response.json();
            const sourceImage = document.fields?.image?.stringValue;
            if (sourceImage) {
              try {
                window.localStorage.setItem(`blog-cover-${post.sourceDocument}`, sourceImage);
              } catch {
                // The image still works when browser storage is unavailable.
              }
            }
            return { ...post, image: sourceImage || null };
          } catch {
            return { ...post, image: null };
          }
        }),
      );

      if (isMounted) setPosts(loadedPosts);
    };

    loadCoverImages();
    return () => {
      isMounted = false;
    };
  }, []);

  const searchText = query.toLowerCase();
  const visiblePosts = posts.filter((post) =>
    `${post.title} ${post.excerpt}`.toLowerCase().includes(searchText),
  );

  const renderPostCard = (post) => (
    <article className={`blog-card blog-card-${post.tone}`} key={post.id}>
      <div className="blog-card-art">
        {post.image ? <img src={post.image} alt="" /> : <span className="blog-image-status">Loading cover...</span>}
        <span>{String(post.id).padStart(2, "0")}</span>
      </div>
      <div className="blog-card-copy">
        <span className="blog-date">{post.date}</span>
        <h2>{post.title}</h2>
        <p>{post.excerpt}</p>
        <button type="button" onClick={() => setSelectedPost(post)}>
          Read note <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>
    </article>
  );

  const renderModal = () => {
    if (!selectedPost) return null;

    return (
      <div
        className="blog-modal-backdrop"
        role="presentation"
        onClick={() => setSelectedPost(null)}
      >
        <article
          className="blog-modal"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPost.title}
          onClick={(event) => event.stopPropagation()}
        >
          <button
            className="blog-modal-close"
            type="button"
            aria-label="Close note"
            onClick={() => setSelectedPost(null)}
          >
            <X size={18} />
          </button>
          {selectedPost.image && <img className="blog-modal-cover" src={selectedPost.image} alt="" />}
          <span className="blog-date">{selectedPost.date}</span>
          <h2>{selectedPost.title}</h2>
          <p>{selectedPost.content}</p>
        </article>
      </div>
    );
  };

  return (
    <main className="project-app-page blog-app-page">
      <div className="project-app-inner">
        <Link to="/projects" className="project-back-link">
          <ArrowLeft size={15} aria-hidden="true" /> Back to projects
        </Link>

        <header className="blog-header">
          <div>
            <p className="project-app-label">
              <BookOpen size={15} aria-hidden="true" /> A small project I built
            </p>
            <h1>Notes worth sharing</h1>
            <p>A little notes page for writing, searching, and reading short posts.</p>
          </div>
        </header>

        <div className="blog-toolbar">
          <label className="blog-search">
            <Search size={16} aria-hidden="true" />
            <span className="sr-only">Search notes</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search notes"
            />
          </label>
          <span>{visiblePosts.length} notes</span>
        </div>

        <section className="blog-grid" aria-label="Blog posts">
          {visiblePosts.map(renderPostCard)}
        </section>
      </div>

      {renderModal()}
    </main>
  );
};

export default ProjectBlogPage;
