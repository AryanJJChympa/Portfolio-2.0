import React from "react";
import { IMAGE } from "../assets";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs } from "react-icons/fa6";
import { Framer } from "lucide-react";
import {
  SiCplusplus,
  SiExpress,
  SiMongodb,
  SiPostman,
  SiTailwindcss,
} from "react-icons/si";
import { motion } from "framer-motion";



const Introduction = () => {

  const skills = [
    {
      name: "HTML",
      icon: <FaHtml5 className="text-black" />,
    },
    {
      name: "CSS",
      icon: <FaCss3Alt className="text-black" />,
    },
    {
      name: "JavaScript",
      icon: <FaJs className="text-black" />,
    },
    {
      name: "React",
      icon: <FaReact className="text-black" />,
    },
    {
      name: "Tailwind",
      icon: <SiTailwindcss className="text-black" />,
    },
    {
      name: "Node.js",
      icon: <FaNodeJs className="text-black" />,
    },
    {
      name: "Express.js",
      icon: <SiExpress className="text-black" />,
    },
    {
      name: "MongoDb",
      icon: <SiMongodb className="text-black" />,
    },
    {
      name: "Postman",
      icon: <SiPostman className="text-black" />,
    },
    {
      name: "C++",
      icon: <SiCplusplus className="text-black" />,
    },
    {
      name : "Motion",
      icon :  <Framer className="text-black" size={40}/>
    }
  ];

  return (
    <div className="w-full min-h-screen text-zinc-900">
      <div className="container mx-auto min-h-screen px-4 py-10">
        {/* Main 3-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
          {/* LEFT IMAGE */}
          <div className="border-2 border-black shadow-2xl rounded-2xl h-[300px] md:h-[500px] overflow-hidden">
            <img
              src={IMAGE.img2}
              alt="img1"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>

          {/* CENTER INTRO */}
          <div className="flex flex-col items-start">
            {/* HELLO */}
            <div className="flex items-center gap-6 w-full">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "fit-content" }}
                transition={{ duration: 1, ease: "easeInOut" }}
                style={{ overflow: "hidden" }}
                viewport ={{once : true}}
              >
                <h1 className="text-3xl md:text-5xl font-bold">HELLO!</h1>
              </motion.div>
              <motion.img
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, ease: "easeInOut", delay: 1 }}
                viewport ={{once : true}}
                src={IMAGE.MyLogo2}
                alt="mylogo2"
                className="hidden md:block w-40"
              />
            </div>

            {/* INTRO TEXT */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, ease: "easeInOut", delay: 2 }}
              viewport ={{once : true}}
              className="text-xs md:text-base leading-relaxed"
            >
              I'm Aryan — A C++ enthusiast with 300+ DSA problems solved on
              LeetCode and GeeksforGeeks, backed by a strong foundation in
              algorithms and data structures. I'm also a full-stack web
              developer, building responsive and dynamic applications using
              modern web technologies. Always eager to learn and take on
              challenges, I’m actively seeking internships, collaborations, and
              exciting opportunities to grow as a software developer.
            </motion.p>

            {/* EDUCATION */}
            <div className="w-full">
              <motion.h1
                initial={{ width: 0 }}
                whileInView={{ width: "fit-content" }}
                transition={{ duration: 1, ease: "easeInOut" }}
                style={{ overflow: "hidden" }}
                viewport ={{once : true}}
                className="text-2xl md:text-5xl font-bold mt-8 xl:mt-6"
              >
                EDUCATION
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, ease: "easeInOut", delay: 1 }}
                viewport ={{once : true}}
                className="text-xs md:text-base mt-2"
              >
                BCA - JECRC University | 2023-2026
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, ease: "easeInOut", delay: 2 }}
                viewport ={{once : true}}
                className="text-xs md:text-base mt-1"
              >
                CGPA - 9.17
              </motion.p>
            </div>
          </div>

          {/* RIGHT SKILLS + EXPERIENCE */}
          <div className="flex flex-col gap-10">
            {/* SKILLS */}
            <div className="flex flex-col items-center mt-8 gap-8">
              <motion.h1
                initial={{ width: 0 }}
                whileInView={{ width: "fit-content" }}
                transition={{ duration: 1, ease: "easeInOut" }}
                style={{ overflow: "hidden" }}
                viewport ={{once : true}}
                className="text-2xl md:text-5xl font-bold text-center md:text-left"
              >
                SKILLS
              </motion.h1>

              <div className="grid grid-cols-3 md:grid-cols-4 gap-6 place-items-center w-full">
                {skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex flex-col items-center hover:scale-105 transition-transform"
                  >
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 1, ease: "easeInOut", delay: 1 }}
                      viewport ={{once : true}}
                      className="text-3xl md:text-5xl"
                    >
                      {skill.icon}
                    </motion.div>

                    <motion.p
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 1, ease: "easeInOut", delay: 2 }}
                      viewport ={{once : true}}
                      className="text-xs md:text-base mt-2"
                    >
                      {skill.name}
                    </motion.p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* EXPERIENCE */}

          <div className="w-full xl:col-span-3 flex flex-col xl:flex-row justify-evenly xl:justify-between items-center xl:items-start md:items-center gap-10">
            {/* LEFT — EXPERIENCE */}
            <div className="text-center xl:text-left">
              <motion.h1
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, ease: "easeInOut", delay: 1 }}
                viewport ={{once : true}}
                className="text-xl md:text-3xl font-bold"
              >
                EXPERIENCE
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, ease: "easeInOut", delay: 1 }}
                viewport ={{once : true}}
                className="text-xs md:text-base mt-2"
              >
                Aug - Oct, 2025
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, ease: "easeInOut", delay: 2 }}
                viewport ={{once : true}}
                className="text-xs md:text-base mt-2"
              >
                EchorTrip — Software Developer Intern
              </motion.p>
            </div>

            {/* RIGHT — SOCIAL LINKS */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, ease: "easeInOut", delay: 2 }}
              viewport ={{once : true}}
              className="flex flex-col text-center mt-4 xl:flex-row gap-3 md:gap-6 text-[10px] md:text-base"
            >
              <a
                href="https://www.linkedin.com/in/aryanjjchympa/"
                target="_blank"
                className="hover:underline"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/AryanJJChympa"
                className="hover:underline"
              >
                GitHub
              </a>
              <a
                href="https://www.instagram.com/a_j_chympa/"
                className="hover:underline"
              >
                Instagram
              </a>
              <a href="mailto:aryanjjchympa@gmail.com" className="hover:underline cursor-pointer">
                aryanjjchympa@gmail.com
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Introduction;
