import type { CSSProperties } from "react";

/** A title whose words come up one after the other. */
export function Rise({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span key={i}>
          <span className="rise"><span style={{ "--i": i + start } as CSSProperties}>{word}</span></span>{" "}
        </span>
      ))}
    </>
  );
}
