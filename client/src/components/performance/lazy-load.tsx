import { useState, useEffect, useRef } from 'react';

interface LazyLoadProps {
  children: React.ReactNode;
  placeholder?: React.ReactNode;
  offset?: number;
}

export const LazyLoad: React.FC<LazyLoadProps> = ({ 
  children, 
  placeholder = <div className="animate-pulse bg-gray-200 rounded h-32"></div>, 
  offset = 100 
}) => {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: `${offset}px`,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [offset]);

  return (
    <div ref={ref}>
      {inView ? children : placeholder}
    </div>
  );
};