/** Keyframes used by the classic thank-you page (progress ring, revealed gift cards). */
export function ThankYouKeyframes() {
  return (
    <style>{`
@keyframes mc-ring{0%{box-shadow:0 0 0 0 rgba(244,103,32,.6)}70%,100%{box-shadow:0 0 0 16px rgba(244,103,32,0)}}
@keyframes mc-rise{from{opacity:0;transform:translateY(12px)}}
`}</style>
  );
}
