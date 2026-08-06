import { useEffect, useState } from 'react';
import { FaArrowUp } from 'react-icons/fa';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (!visible) return null;
  return (
    <button className="btn btn-primary fixed bottom-6 right-6 h-12 w-12 rounded-full px-0" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} title="Back to top">
      <FaArrowUp />
    </button>
  );
}
