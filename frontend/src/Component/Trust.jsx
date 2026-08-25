import { useEffect, useRef, useState } from "react";
import "../Component/Trust.css";

export default function Trust() {
  const [startCount, setStartCount] = useState(false);
  const sectionRef = useRef(null);

  const [notes, setNotes] = useState(0);
  const [quizzes, setQuizzes] = useState(0);
  const [satisfaction, setSatisfaction] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCount(true);
        }
      },
      {
        threshold: 0.4,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!startCount) return;

    let notesInterval = setInterval(() => {
      setNotes((prev) => {
        if (prev >= 10000) {
          clearInterval(notesInterval);
          return 10000;
        }
        return prev + 100;
      });
    }, 15);

    let quizInterval = setInterval(() => {
      setQuizzes((prev) => {
        if (prev >= 50000) {
          clearInterval(quizInterval);
          return 50000;
        }
        return prev + 500;
      });
    }, 15);

    let satisfactionInterval = setInterval(() => {
      setSatisfaction((prev) => {
        if (prev >= 95) {
          clearInterval(satisfactionInterval);
          return 95;
        }
        return prev + 1;
      });
    }, 30);

    return () => {
      clearInterval(notesInterval);
      clearInterval(quizInterval);
      clearInterval(satisfactionInterval);
    };
  }, [startCount]);

  return (
    <section className="trust" ref={sectionRef}>
      <h1>Numbers That Build Trust</h1>

      <p>Trusted by students across India</p>

      <div className="trust-grid">

        <div className="trust-card">
          <h2>{notes.toLocaleString()}+</h2>
          <span>Notes Processed</span>
        </div>

        <div className="trust-card">
          <h2>{quizzes.toLocaleString()}+</h2>
          <span>Quizzes Generated</span>
        </div>

        <div className="trust-card">
          <h2>{satisfaction}%</h2>
          <span>Student Satisfaction</span>
        </div>

      </div>
    </section>
  );
}