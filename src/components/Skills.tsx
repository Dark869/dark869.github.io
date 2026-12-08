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
               <div
                  key={category.key}
                  className="flex flex-col gap-4 bg-zinc-800/40 border border-zinc-700/60 rounded-2xl p-5 hover:border-zinc-600 transition-colors duration-300"
               >
                  <div className="flex items-center gap-2.5">
                     <span
                        className={`h-2 w-2 rounded-full ${category.accent}`}
                        aria-hidden="true"
                     />
                     <h3 className="text-sm font-semibold tracking-wide text-neutral-300 uppercase">
                        {t(`skills.categories.${category.key}`)}
                     </h3>
                  </div>

                  <div className="h-px bg-zinc-700/50" />

                  <ul className="flex flex-wrap justify-center gap-3">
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
               </div>
            ))}
         </div>
      </section>
   );
};

export default Skills;
