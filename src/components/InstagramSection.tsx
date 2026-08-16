import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Heart, Sparkles, ExternalLink } from 'lucide-react';

interface InstagramPost {
  id: string;
  imageUrl: string;
  likes: string;
  caption: string;
}

const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig1',
    imageUrl: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=800&auto=format&fit=crop',
    likes: '1.2k',
    caption: 'Korean Strawberry Chantilly fresh off the bench 🍓 #thepastryhouse',
  },
  {
    id: 'ig2',
    imageUrl: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?q=80&w=800&auto=format&fit=crop',
    likes: '2.4k',
    caption: 'Pastel pink vintage heart cake piping details 🎀 #koreancake',
  },
  {
    id: 'ig3',
    imageUrl: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=800&auto=format&fit=crop',
    likes: '1.8k',
    caption: 'Ribbon buttercream swirls for a special 21st birthday ✨',
  },
  {
    id: 'ig4',
    imageUrl: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=800&auto=format&fit=crop',
    likes: '950',
    caption: 'Handwritten chocolate script: "You are loved" 🤍',
  },
  {
    id: 'ig5',
    imageUrl: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=800&auto=format&fit=crop',
    likes: '3.1k',
    caption: 'Wild blueberry & raspberry vanilla chiffon tower 🫐',
  },
  {
    id: 'ig6',
    imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800&auto=format&fit=crop',
    likes: '1.5k',
    caption: 'Golden AOP French butter croissant mornings 🥐',
  },
  {
    id: 'ig7',
    imageUrl: 'https://images.unsplash.com/photo-1519869325930-281384150729?q=80&w=800&auto=format&fit=crop',
    likes: '2.7k',
    caption: 'Soft butter yellow & baby blue ombre celebration cake 💛',
  },
  {
    id: 'ig8',
    imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop',
    likes: '4.2k',
    caption: 'Belgian 70% Dark Chocolate mirror glaze cake 🍫',
  },
];

export const InstagramSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#FDFCF8] border-b border-[#1C110D]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center space-x-2 bg-[#FAF7F2] border border-[#1C110D]/10 px-4 py-1.5 rounded-full">
              <Instagram className="w-3.5 h-3.5 text-[#600E16]" />
              <span className="text-[10px] uppercase tracking-[0.35em] text-[#600E16] font-bold">
                @THEPASTRYHOUSE
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-black text-[#1C110D]">
              Follow Our Sweet Journey
            </h2>
            <p className="text-sm text-[#1C110D]/70 font-light">
              Daily baking reels, behind-the-scenes piping videos & aesthetic cake showcases on Instagram.
            </p>
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-[#1C110D] text-white hover:bg-[#600E16] text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300 shadow-md flex items-center space-x-3 shrink-0 cursor-pointer"
          >
            <Instagram className="w-4 h-4" />
            <span>Follow Us</span>
            <ExternalLink className="w-3.5 h-3.5 text-white/70" />
          </a>
        </div>

        {/* 8-Grid Instagram Media */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {INSTAGRAM_POSTS.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group relative aspect-square rounded-2xl overflow-hidden bg-[#FAF7F2] border border-[#1C110D]/10 shadow-2xs hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <img
                src={post.imageUrl}
                alt={post.caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-[#1C110D]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between text-white">
                <div className="flex justify-end">
                  <div className="flex items-center space-x-1.5 bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold">
                    <Heart className="w-3.5 h-3.5 fill-current text-[#E8B4B8]" />
                    <span>{post.likes}</span>
                  </div>
                </div>

                <p className="text-xs font-serif line-clamp-2 text-white/90">
                  {post.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
