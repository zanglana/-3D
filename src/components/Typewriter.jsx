import React, { useState, useEffect } from "react";

export default function Typewriter({ text = "", speed = 80 }) {
  const [out, setOut] = useState("");
  useEffect(() => {
    let idx = 0;
    setOut("");
    const id = setInterval(() => {
      setOut((s) => s + text[idx]);
      idx++;
      if (idx >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);

  return <span className="whitespace-pre-wrap">{out}</span>;
}
