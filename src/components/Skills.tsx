"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import IconSkills from "@/components/IconSkills";
import SKILL_CATEGORIES from "@/data/skills";

const Skills = () => {
   const { t } = useLanguage();

   return (
      <section
         id="skills"
         className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-0 pb-10 scroll-mt-24"
      >
         <h2 className="text-xl sm:text-2xl font-bold w-full pt-10 mb-6 sm:mb-7 lg:mb-8 text-center lg:text-left">
            {t("skills.title")}
         </h2>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SKILL_CATEGORIES.map((category) => (
               <article
                  key={category.key}
                  className="group/card relative flex flex-col gap-4 bg-zinc-800/50 border border-zinc-700/60 rounded-2xl p-5 hover:border-zinc-500/80 transition-all duration-300"
               >
                  <div
                     className="absolute inset-0 rounded-2xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none"
                     style={{
                        boxShadow: "inset 0 0 30px rgba(255,255,255,0.03)",
                     }}
                  />

                  <div className="flex items-center justify-between gap-2">
                     <div className="flex items-center gap-2.5">
                        <span
                           className={`h-2.5 w-2.5 rounded-full ${category.accent}`}
                           aria-hidden="true"
                        />
                        <h3 className="text-sm font-semibold tracking-wide text-neutral-200 uppercase">
                           {t(`skills.categories.${category.key}`)}
                        </h3>
                     </div>
                     <span className="text-xs font-mono text-neutral-400 bg-zinc-900/60 border border-zinc-700/50 px-2 py-0.5 rounded-full">
                        {category.skills.length}
                     </span>
                  </div>

                  <div className="h-px bg-zinc-700/50" />

                  <ul className="flex flex-wrap justify-center items-center my-auto gap-2.5">
                     {category.skills.map((skill) => (
                        <li key={skill.name}>
                           <IconSkills
                              imageSrc={skill.icon}
                              altText={skill.name}
                              bg={skill.bg}
                              border={skill.border}
                              textColor={skill.textColor}
                           />
                        </li>
                     ))}
                  </ul>
               </article>
            ))}
         </div>
      </section>
   );
};

export default Skills;
