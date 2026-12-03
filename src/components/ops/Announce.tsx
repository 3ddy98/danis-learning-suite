/** The live announcer: every move, said in words ("Subtracted 5 from both sides. Now 3x = 15."). Invisible. */
export default function Announce({ text }: { text: string }) {
  return <p className="sr-only" role="status" aria-live="polite">{text}</p>
}
