import React, { useEffect, useState, useRef } from 'react';

const Timer = () => {
  const [time, setTime] = useState(0);
  const timerId = useRef(null); // persists across renders

  const stopTimer = () => {
    clearInterval(timerId.current);
    timerId.current = null;
  };

  useEffect(() => {
    timerId.current = setInterval(() => {
      setTime(time+1);
    }, 1000);

    return () => clearInterval(timerId.current); // cleanup on unmount
  }, [time]);

  return (
    <div>
      <h1>time: {time}</h1>
      <button onClick={stopTimer}>stop</button>
    </div>
  );
};

export default Timer;
