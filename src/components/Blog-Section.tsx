//Blog section component - displays a list of blog posts - Assimilates HTML5

import React from 'react';

const BlogSection: React.FC = () => {
  return (
    <section className="blog-section">
      <h2>Latest Blog Posts</h2>
      <p>Stay updated with our latest topics around coffee and cafe culture.</p>
      <div className="blog-posts">
        <article className="blog-post">
          <h3>Coffee Brewing Techniques</h3>
          <p>To toast or to roast...</p>
          <a href="/blog/post-1">Read More</a>
        </article>
        <article className="blog-post">
          <h3>Exploring Coffee Varieties</h3>
          <p>Deciding on the best coffee and the time of day to enjoy it...</p>
          <a href="/blog/post-2">Read More</a>
        </article>
        <article className="blog-post">
          <h3>In the Cafe: Father's</h3>
          <p>Coffee and Lifestyle...</p>
          <a href="/blog/post-3">Read More</a>
        </article>
      </div>
    </section>
  );
};

export default BlogSection;
