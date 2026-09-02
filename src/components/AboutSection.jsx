import React from "react";
import { forwardRef } from "react";
import { motion } from "framer-motion";

// A wordmark rather than the company logo, so nothing trademarked is bundled.
const OpenTextMark = () => (
  <span className="inline-flex items-center justify-center h-10 px-3 rounded-md bg-panel border border-red-400/40 text-xs font-bold tracking-widest text-red-500">
    OT
  </span>
);

const AboutSection = forwardRef((props, ref) => {
  return (
    <section
      ref={ref}
      id="about"
      className="bg-canvas text-ink min-h-screen flex items-center py-20 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Red glow effect */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1/2 h-1/2 bg-glow blur-3xl rounded-full"></div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Title & Description */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 heading-gradient">
            WHO I AM
          </h2>
          <p className="text-base md:text-lg opacity-90 max-w-2xl mx-auto leading-relaxed">
            A Software Developer at OpenText and a Computer Science graduate
            from IIIT Kota. I build full stack products end to end, and I am
            currently going deep into Generative AI with Python, building
            agentic systems where a model reasons about what to do and the code
            stays in charge of what actually gets saved. Strong foundation in
            data structures and algorithms, and a real liking for problems that
            make me think.
          </p>
        </div>

        {/* Education & Skills Columns */}
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Experience and Education Timeline */}
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-8 heading-gradient">
              Experience
            </h3>
            <div className="relative pl-8 border-l-2 border-red-600/30 space-y-10 mb-14">
              {/* OpenText, full time */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="absolute w-3 h-3 bg-red-400 rounded-full -left-[20px] top-2 ring-4 ring-red-400/20"></div>
                <div className="flex flex-wrap items-center gap-3 mb-1">
                  <OpenTextMark />
                  <p className="font-semibold">Jul 2026 &ndash; Present</p>
                  <span className="px-2 py-0.5 text-[11px] uppercase tracking-wider rounded-full bg-red-500/15 text-red-300 border border-red-400/40">
                    Current
                  </span>
                </div>
                <p className="opacity-90 font-medium">Software Developer</p>
                <p className="opacity-80 mt-1">OpenText</p>
                <p className="opacity-70 mt-1 text-sm">
                  Building and shipping production features, and working with
                  Generative AI in Python.
                </p>
              </motion.div>

              {/* OpenText, internship */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="absolute w-3 h-3 bg-red-400/70 rounded-full -left-[20px] top-2"></div>
                <div className="flex flex-wrap items-center gap-3 mb-1">
                  <OpenTextMark />
                  <p className="font-semibold">Jan 2026 &ndash; Jul 2026</p>
                </div>
                <p className="opacity-90 font-medium">
                  Software Engineer Intern
                </p>
                <p className="opacity-80 mt-1">OpenText</p>
                <p className="opacity-70 mt-1 text-sm">
                  Converted to a full time role at the end of the internship.
                </p>
              </motion.div>
            </div>

            <h3 className="text-2xl font-bold mb-8 heading-gradient">
              Education &amp; Formation
            </h3>
            <div className="relative pl-8 border-l-2 border-red-600/30 space-y-10">
              {/* B.Tech */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="absolute w-3 h-3 bg-red-400 rounded-full -left-[20px] top-2"></div>
                <div className="flex items-center gap-4 mb-1">
                  <img
                    src="/files/iiitkota.webp"
                    alt="IIIT Kota"
                    className="w-10 h-10 rounded-md object-contain"
                  />
                  <p className="font-semibold">2022 – 2026</p>
                </div>
                <p className="opacity-80">B.Tech in Computer Science</p>
                <p className="opacity-80 mt-1">
                  Indian Institute of Information Technology (IIIT) Kota
                </p>
                <p className="opacity-80 mt-1">CGPA: 8.07</p>
              </motion.div>

              {/* 12th Grade */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="absolute w-3 h-3 bg-red-400 rounded-full -left-[20px] top-2"></div>
                <div className="flex items-center gap-4 mb-1">
                  <img
                    src="/files/school.png"
                    alt="Aggarwal Public School"
                    className="w-10 h-10 rounded-md object-contain"
                  />
                  <p className="font-semibold">2021 – 2022</p>
                </div>
                <p className="opacity-80">Higher Secondary (12th Grade)</p>
                <p className="opacity-80 mt-1">
                  Aggarwal Public School, Ballabgarh, Faridabad
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Skills Cards */}
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-8 heading-gradient">
              Core Capabilities
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: "Generative AI",
                  desc: "Building agentic features in Python: prompt design, structured output, and validation so a model can never write bad data.",
                  delay: 0.2,
                },
                {
                  title: "Full Stack Development",
                  desc: "End to end products with React, Node and TypeScript, from the first component to a deployed server.",
                  delay: 0.3,
                },
                {
                  title: "Data Structures & Algorithms",
                  desc: "Tackling challenging problems through efficient algorithms and thoughtful problem-solving.",
                  delay: 0.4,
                },
                {
                  title: "Deployment & Operations",
                  desc: "Shipping to AWS with Nginx, PM2 and Cloudflare, then keeping it healthy once real people depend on it.",
                  delay: 0.5,
                },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  className="group relative p-6 bg-panel backdrop-blur-sm border rounded-xl border-red-400/50 overflow-hidden transition-all duration-300 hover:scale-[1.03] ease-in-out"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: item.delay, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  {/* animated border glow layer */}
                  <div className="glow-hover absolute inset-0 rounded-xl z-0"></div>

                  {/* content */}
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                    <p className="opacity-80 text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
});

export default AboutSection;
