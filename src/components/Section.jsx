import React, { useEffect, useRef } from 'react';
import './Section.css';

const Section = ({ title, items = [], layout, background, groups = [] }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          sectionRef.current.classList.add('visible');
        }
      },
      { threshold: 0.2 }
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

  const sectionClass = `section ${background || ''} ${layout || ''}`;

  return (
    <section ref={sectionRef} className={sectionClass}>
      <h2>{title}</h2>

      {groups.length > 0 ? (
        <div className="grouped-list">
          {groups.map((group, index) => (
            <div key={index} className="group">
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <div className={`items ${layout}`}>
          {items.map((item, index) => (
            <div key={index} className="item">
              {item.icon && <span className="icon">{item.icon}</span>}
              {item.title && <h3>{item.title}</h3>}
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Section;
