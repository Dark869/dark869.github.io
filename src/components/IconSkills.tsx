import IconSkillsProps from "@/types/iconSkillsprops";

const IconSkills = ({
   imageSrc,
   altText,
   bg,
   border,
   textColor,
}: IconSkillsProps) => {
   return (
      <div
         className={`group relative inline-flex items-center justify-center place-items-center ${bg} rounded-3xl p-5 border border-transparent ${border} transition-colors duration-300`}
      >
         <img src={imageSrc} alt={altText} className="w-8 h-8" />
         <span
            className={`pointer-events-none absolute bottom-full z-20 mb-2 whitespace-nowrap rounded-xl bg-neutral-900 px-2.5 py-1 text-xs font-medium border border-current shadow-lg ${textColor} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
         >
            {altText}
         </span>
      </div>
   );
};

export default IconSkills;
