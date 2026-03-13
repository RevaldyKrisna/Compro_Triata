import { useEffect, useRef, useState } from "react";

const delayClassMap = {
  0: "",
  200: "animation-delay-200",
  400: "animation-delay-400",
  1000: "animation-delay-1000",
  2000: "animation-delay-2000",
  4000: "animation-delay-4000",
};

const Reveal = ({ children, delay = 0, className = "" }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const delayCls = delayClassMap[delay] || "";

  return (
    <div
      ref={ref}
      className={`${className} ${visible ? `animate-fade-in-up ${delayCls}` : "reveal-hidden"}`}
    >
      {children}
    </div>
  );
};

export default Reveal;
