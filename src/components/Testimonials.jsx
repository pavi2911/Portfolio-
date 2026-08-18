import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // TODO: replace with real testimonials
  const testimonials = [
    {
      name: 'Sarah Johnson',
      title: 'Product Manager',
      text: "Pavithran is an exceptional developer who consistently delivers high-quality code. His attention to detail and ability to architect clean frontend solutions made a huge impact on our project's success.",
      rating: 5,
      image: 'https://i.pravatar.cc/150?img=47'
    },
    {
      name: 'Michael Chen',
      title: 'Senior Engineer',
      text: "Working with Pavithran was a great experience. He is quick to learn new technologies and has a great eye for design and performance optimization. A true full-stack talent.",
      rating: 5,
      image: 'https://i.pravatar.cc/150?img=11'
    }
  ];

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-nearblack mb-4">What People Say</h2>
          <p className="text-gray-600 max-w-md">Collaborating with great teams to build products that make a difference.</p>
        </div>
        
        {/* Navigation Arrows */}
        <div className="flex items-center gap-3">
          <button 
            onClick={prev}
            className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-nearblack hover:bg-gray-50 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <span className="font-bold text-nearblack min-w-[3rem] text-center">
            {currentIndex + 1} / {testimonials.length}
          </span>
          <button 
            onClick={next}
            className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-nearblack hover:bg-gray-50 transition-colors"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div 
          className="flex transition-transform duration-500 ease-in-out gap-6"
          style={{ transform: `translateX(-${currentIndex * (100 / (window.innerWidth >= 768 ? 2 : 1))}%)` }}
        >
          {testimonials.map((t, idx) => (
            <div 
              key={idx} 
              className="w-full md:w-[calc(50%-0.75rem)] shrink-0 bg-accent rounded-3xl p-8 relative"
            >
              {/* Star Icon Badge */}
              <div className="absolute top-8 right-8 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                <Star className="fill-nearblack text-nearblack" size={20} />
              </div>

              <div className="flex items-center gap-4 mb-6">
                <img src={t.image} alt={t.name} className="w-16 h-16 rounded-full border-4 border-white object-cover shadow-sm" />
                <div>
                  <div className="flex gap-1 mb-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="fill-nearblack text-nearblack" size={14} />
                    ))}
                  </div>
                  <h4 className="font-bold text-nearblack font-display">{t.name}</h4>
                  <p className="text-sm font-medium text-nearblack/70">{t.title}</p>
                </div>
              </div>
              
              <p className="text-nearblack font-medium leading-relaxed text-lg">"{t.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
