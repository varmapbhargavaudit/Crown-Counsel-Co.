"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, User, Globe } from "lucide-react";

interface Article {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  source: string;
  category: string;
  image: string;
  href: string;
}

const articles: Article[] = [
  {
    id: "1",
    title: "Global Real Estate Private Markets Outlook",
    excerpt:
      "Institutional investors continue increasing allocations to global real estate. Explore how private market strategies are reshaping long-term portfolio diversification.",
    author: "Sarah Mitchell",
    source: "Financial Times",
    category: "Real Assets",
    date: "March 10, 2024",
    readTime: "7 min read",
    image:
      "https://images.pexels.com/photos/7519351/pexels-photo-7519351.jpeg",
    href: "#",
  },
  {
    id: "2",
    title: "Gold and Precious Metals in a High-Inflation World",
    excerpt:
      "As inflation and geopolitical uncertainty rise, precious metals continue to play a key role in capital preservation and long-term portfolio resilience.",
    author: "Michael Chen",
    source: "Bloomberg",
    category: "Commodities",
    date: "March 8, 2024",
    readTime: "5 min read",
    image:
      "https://images.pexels.com/photos/342943/pexels-photo-342943.jpeg",
    href: "#",
  },
  {
    id: "3",
    title: "The Rise of Fractional Ownership in Alternative Assets",
    excerpt:
      "Technology is transforming access to alternative investments. Discover how fractional structures are expanding access to previously illiquid assets.",
    author: "Emma Rodriguez",
    source: "Reuters",
    category: "Private Markets",
    date: "March 6, 2024",
    readTime: "6 min read",
    image:
      "https://images.pexels.com/photos/8293737/pexels-photo-8293737.jpeg",
    href: "#",
  },
];

const Articles = () => {
  return (
    <section className="relative py-20 md:py-28 bg-[#faf9f6] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

        {/* Section Header */}
        <div className="text-center mb-16">

          {/* Tag */}
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full border border-gray-200 bg-white text-[#0a3d2e] text-xs font-semibold tracking-wider uppercase"
          >
            Insights & Market Intelligence
          </motion.span>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#0a3d2e] mt-6 leading-tight max-w-3xl mx-auto"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            Global Investment <span className="text-lime-500">Insights</span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto"
          >
            Stay informed with the latest market intelligence, research, and
            thought leadership shaping global investment strategies.
          </motion.p>
        </div>

        {/* Articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {articles.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 border border-gray-100"
            >
              {/* Image */}
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-6">

                {/* Category + Source */}
                <div className="flex items-center justify-between text-xs mb-3">
                  <span className="px-2 py-1 bg-lime-100 text-lime-700 rounded-md font-medium">
                    {article.category}
                  </span>

                  <span className="flex items-center gap-1 text-gray-500">
                    <Globe className="w-3 h-3" />
                    {article.source}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-[#0a3d2e] leading-snug mb-3 group-hover:text-lime-600 transition">
                  <a href={article.href}>{article.title}</a>
                </h3>

                {/* Excerpt */}
                <p className="text-gray-600 text-sm leading-relaxed mb-5 line-clamp-3">
                  {article.excerpt}
                </p>

                {/* Meta */}
                <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {article.date}
                  </div>

                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {article.author}
                  </div>

                  <span>{article.readTime}</span>
                </div>

                {/* Read More */}
                <a
                  href={article.href}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#0a3d2e] hover:text-lime-500 transition"
                >
                  View Insight
                  <ArrowUpRight className="w-4 h-4" />
                </a>

              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Articles;