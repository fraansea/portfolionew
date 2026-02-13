import type { ProjectDataInterface } from "@/lib/projectData";
import React from "react";

export const ProjectSection: React.FC<ProjectDataInterface> = ({
  title,
  description,
  sections,
}) => {
  const displaySections = sections && sections.length > 0
    ? sections
    : [
        { title: "Solution", description: "", images: [] as { url: string; visible: boolean }[] },
      ];

  return (
    <>
      <section className="w-full">
        <h2 className="mt-[74px] text-2xl font-semibold leading-[1.1] tracking-[-0.72px] text-black max-md:mt-10">
          Project Overview
        </h2>

        <p className="mt-5 text-base font-medium leading-[22px] tracking-[0.16px] text-[rgba(90,90,90,1)] max-md:mr-2.5 max-md:max-w-full">
          {description}
        </p>
      </section>

      {displaySections.map((section, i) => (
        <section key={i} className="w-full">
          <h2 className="mt-[74px] text-2xl font-semibold leading-[1.1] tracking-[-0.72px] text-black max-md:mt-10">
            {section.title}
          </h2>

          <p className="mt-5 text-base font-medium leading-[22px] tracking-[0.16px] text-[rgba(90,90,90,1)] max-md:mr-2.5 max-md:max-w-full">
            {section.description}
          </p>

          {section.images
            ?.filter((img) => img.visible && img.url)
            .map((img, j) => (
              <img
                key={j}
                src={img.url}
                alt={section.description}
                className="mt-[72px] aspect-[1.34] w-full rounded-[20px] object-contain max-md:mt-10 max-md:max-w-full"
              />
            ))}
        </section>
      ))}
    </>
  );
};
