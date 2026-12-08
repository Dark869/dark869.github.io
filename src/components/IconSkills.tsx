import IconSkillsProps from "@/types/iconSkillsprops";

const IconSkills = ({
   imageSrc,
   altText,
   bg,
   border,
}: IconSkillsProps) => {
   return (
      <div
         className={`group inline-flex items-center gap-2.5 ${bg} rounded-xl px-3 py-2 border border-zinc-700/50 ${border} transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-800/80`}
      >
         <img
            src={imageSrc}
            alt={altText}
            width={20}
            height={20}
            loading="lazy"
            className="w-5 h-5 object-contain flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
         />
         <span className="text-xs sm:text-sm font-medium text-neutral-200 group-hover:text-white transition-colors duration-300 whitespace-nowrap">
            {altText}
         </span>
      </div>
   );
};

export default IconSkills;
