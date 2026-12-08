"use client";

import Image from "next/image";
import SocialMediaButton from "@/components/SocialMediaButtom";
import SocialMedia from "@/data/socialMedia";
import { useLanguage } from "@/contexts/LanguageContext";
import { SocialMediaItem } from "@/types/SocialMedia";

const CV_FILES: Record<string, string> = {
   es_MX: "/cv/CV_Victor_Lopez_ES.pdf",
   en_US: "/cv/CV_Victor_Lopez_EN.pdf",
};

const CONTACT_EMAIL = "mailto:ing.victor97@gmail.com";

const PresentationStyles = {
   DivPresentation: "pt-32 md:pt-32 lg:pt-40 w-full font-sans",
   containerPresentation:
      "flex lg:w-3/6 flex-col lg:flex-row items-center max-w-6xl mx-auto px-4 sm:px-6 md:px-8 gap-6 md:gap-8 lg:gap-0",
   presentationText: "flex flex-col space-y-3 md:space-y-4 md:flex-1 w-full",
   h1: "text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-bold text-center lg:text-left",
   h2: "text-balance text-center lg:text-left",
   presentationImage:
      "flex justify-center lg:justify-end md:flex-1 lg:order-last order-first w-full lg:w-auto",
   imageOwner:
      "rounded-4xl w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-[300px] lg:h-[300px]",
};

const Presentation = () => {
   const { t, language } = useLanguage();
   const cvPath = CV_FILES[language] ?? CV_FILES.es_MX;

   return (
      <>
         <div className={PresentationStyles.DivPresentation}>
            <div className={PresentationStyles.containerPresentation}>
               <div className={PresentationStyles.presentationText}>
                  <h1 className={PresentationStyles.h1}>Victor López</h1>
                  <h2
                     className={`${PresentationStyles.h2} text-lg sm:text-xl lg:text-xl italic`}
                  >
                     {t("presentation.position")}
                  </h2>
                  <h2
                     className={`${PresentationStyles.h2} text-sm sm:text-base md:text-md lg:text-md text-neutral-300`}
                  >
                     {t("presentation.description")}
                  </h2>

                  {/* Botones CTA */}
                  <div className="w-full flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                     <a
                        href={cvPath}
                        download
                        className="inline-flex items-center justify-center gap-2 bg-neutral-100 text-neutral-900 font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-white transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                     >
                        <svg
                           xmlns="http://www.w3.org/2000/svg"
                           viewBox="0 0 24 24"
                           fill="none"
                           stroke="currentColor"
                           strokeWidth={2}
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           className="w-4 h-4"
                           aria-hidden="true"
                        >
                           <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                           <polyline points="7 10 12 15 17 10" />
                           <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                        <span>{t("presentation.downloadCv")}</span>
                     </a>

                     <a
                        href={CONTACT_EMAIL}
                        className="inline-flex items-center justify-center gap-2 bg-zinc-800/70 text-neutral-200 font-medium text-sm px-5 py-2.5 rounded-xl border border-zinc-700 hover:border-zinc-500 hover:bg-zinc-800 hover:text-white transition-all duration-200 hover:-translate-y-0.5"
                     >
                        <svg
                           xmlns="http://www.w3.org/2000/svg"
                           viewBox="0 0 24 24"
                           fill="none"
                           stroke="currentColor"
                           strokeWidth={2}
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           className="w-4 h-4"
                           aria-hidden="true"
                        >
                           <rect width="20" height="16" x="2" y="4" rx="2" />
                           <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                        <span>{t("presentation.contactMe")}</span>
                     </a>
                  </div>

                  <div className="w-full flex flex-row justify-center lg:justify-start space-x-3 sm:space-x-4 mt-2">
                     {SocialMedia.map((socialMedia: SocialMediaItem) => (
                        <SocialMediaButton
                           key={socialMedia.name}
                           name={socialMedia.name}
                           url={socialMedia.url}
                           icon={socialMedia.icon}
                           alt={socialMedia.alt}
                        />
                     ))}
                  </div>
               </div>
               <div className={PresentationStyles.presentationImage}>
                  <Image
                     src="/images/photo.jpg"
                     alt="Foto de Victor López"
                     width={300}
                     height={300}
                     loading="eager"
                     className={PresentationStyles.imageOwner}
                  />
               </div>
            </div>
         </div>
      </>
   );
};

export default Presentation;
