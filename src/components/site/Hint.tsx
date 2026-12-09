/** Tells people how to play with the world, worded for mouse or touch. */
export default function Hint({ fine, touch, className = '' }: { fine: string; touch: string; className?: string }) {
  return (
    <p className={`hint ${className}`}>
      <span className="hint-fine">{fine}</span>
      <span className="hint-touch">{touch}</span>
    </p>
  );
}
