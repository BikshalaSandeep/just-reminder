import React, { useEffect, useRef, useState } from "react";

const RenderCounter = () => {
  const [name, setName] = useState("");
  const renderCount = useRef(0);

  useEffect(() => {
    renderCount.current = renderCount.current + 1;
  });

  return (
    <div>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Type something"
      />
      <h2>Component Rendered: {renderCount.current} times</h2>
    </div>
  );
};

export default RenderCounter;
