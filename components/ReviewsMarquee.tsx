import React, { useEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';

const reviews = [
  { text: "I used it for my agency first. Closed 3 extra deals. Now every client gets it.", name: "Alex M. (Agency Owner)" },
  { text: "The white-label option adds $10k/year to our bottom line per client.", name: "Sarah J." },
  { text: "My clients stopped blaming my leads. They finally see their own sales team was the issue.", name: "Michael R." },
  { text: "We installed this for a chiropractor client. Their show rate went from 20% to 60%.", name: "David W." },
  { text: "The 60-second response time is a game changer for high-ticket service leads.", name: "Emily C." },
  { text: "Retention saver. My churn rate dropped by half since we started installing this.", name: "Robert H." },
  { text: "System paid for itself in the first week. Absolute no-brainer for agencies.", name: "Daniel K." },
  { text: "The long-term nurture sequence woke up leads from 6 months ago for my client.", name: "Olivia M." },
  { text: "The daily reporting lets me show my clients exactly what's happening. Total clarity.", name: "William B." },
  { text: "Seamless integration with HubSpot. Didn't break our current setup at all.", name: "Thomas G." },
];

interface ReviewCardProps {
  text: string;
  name: string;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ text, name }) => (
  <div className="flex-shrink-0 w-80 md:w-96 bg-[#1e293b] border border-slate-700 p-6 rounded-xl hover:border-emerald-500/50 transition-colors">
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-4 h-4 text-emerald-500 fill-emerald-500" />
      ))}
    </div>
    <p className="text-slate-300 italic mb-4 text-sm leading-relaxed">"{text}"</p>
    <p className="text-white font-bold text-sm">{name}</p>
  </div>
);

export const ReviewsMarquee: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (sectionRef.current) {
            observer.unobserve(sectionRef.current);
          }
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className={`py-20 border-b border-slate-900 bg-slate-950/50 overflow-hidden ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
    >
      <div className="text-center mb-12 px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Our Work Speaks For Itself</h2>
        <p className="text-slate-500 font-mono text-xs uppercase tracking-widest">Agency Partners</p>
      </div>

      <div className="relative flex overflow-hidden group">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none"></div>
        
        {/* 
           We render the set of reviews twice in a single row.
           The CSS animation 'marquee' translates this container by -50%.
           Since the container holds 2 identical sets, translating -50% (the width of 1 set)
           creates a seamless loop.
        */}
        <div className="flex w-max gap-6 animate-marquee group-hover:[animation-play-state:paused] px-3">
          {reviews.map((review, i) => (
            <ReviewCard key={`r1-${i}`} text={review.text} name={review.name} />
          ))}
          {/* Duplicate set for seamless loop */}
          {reviews.map((review, i) => (
            <ReviewCard key={`r2-${i}`} text={review.text} name={review.name} />
          ))}
        </div>
      </div>
    </section>
  );
};