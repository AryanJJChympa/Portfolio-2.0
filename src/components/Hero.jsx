import React, { useEffect, useState } from "react";
import { motion, delay } from "motion/react"



const Hero = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(()=>{
    const checkScreen=()=> setIsMobile(window.innerWidth < 768);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return ()=> window.removeEventListener("resize",checkScreen);
  }, []);

  
  return (
   <div className="w-full min-h-screen bg-zinc-900 text-zinc-100">
  <div className="flex  justify-center items-center min-h-screen gap-10 md:gap-20 tracking-wide px-4 text-center md:text-left">
    {/* Left side */}
    <div className="text-3xl sm:text-4xl md:text-6xl flex flex-col gap-4">
      <motion.div
        initial={{opacity : 0, x : -100}}
        animate={{opacity : 1, x : 0}}
        transition={{duration : 2}}
      >Welcome</motion.div>

      <motion.div
        initial={{opacity : 0, x :isMobile? 0 : -100}}
        animate={{opacity : 1, x :isMobile? 0 : 100}}
        transition={{duration : 2, delay : 0.4}}
      >To</motion.div>

      <motion.div
        initial={{opacity : 0, x :isMobile? 0 : -100}}
        animate={{opacity : 1, x :isMobile? 0 : 100}}
        transition={{duration : 2, delay : 0.6}}
      >My</motion.div>
    </div>

    {/* Middle */}
    <motion.div
        initial={{opacity : 0, x : -100}}
        animate={{opacity : 1, x : 0}}
        transition={{duration : 2, delay : 1}}
    className="font-extrabold text-7xl sm:text-8xl md:text-9xl">7</motion.div>

    {/* Right side */}
    <motion.div
    initial={{opacity : 0, scale : 1.4}}
        animate={{opacity : 1, scale : 1}}
        transition={{duration : 2, delay : 1.4}}
    className="flex flex-col font-extrabold text-3xl sm:text-4xl md:text-5xl text-center ml-0 md:ml-2">
      {"PORTFOLIO".split("").map((char, i) => (
        <span key={i}>{char}</span>
      ))}
    </motion.div>
  </div>
</div>

  );
};

export default Hero;
