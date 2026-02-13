import React from "react";
import { ProjectCard } from "./ProjectCard";
import {
  KodabyteCompanyBadge,
  LevantateCompanyBadge,
  MarketsMojoCompanyBadge,
} from "./CompanyLogo";
import { getProjects } from "@/lib/projectData";
import { ChevronRight } from "lucide-react";

export const WorkExperience: React.FC = () => {
  const projects = getProjects();
  return (
    <section
      className="flex w-full flex-col items-center px-4 max-md:items-center max-md:text-center sm:px-8 md:px-12"
      data-aos="fade-up"
    >
      <img
        src="https://cdn.builder.io/api/v1/image/assets/75b8460b6ce84d6296a26b9d9db8bac5/19e12d7bb1682fb09779e8b5fa939dd45a544f4f?placeholderIfAbsent=true"
        alt="Work experience icon"
        className="mt-12 aspect-[6.49] w-[156px] max-w-full object-contain max-md:mt-10"
      />
      <h2 className="mt-[64px] font-manrope text-[32px] font-semibold leading-none tracking-[-0.96px] text-black">
        Here's What I've Been Up To.
      </h2>
      <p className="mt-4 font-manrope text-base font-normal text-zinc-600">
        A collection of work I'm proud to share.
      </p>
      <a
        href="#projects"
        className="mt-8 inline-flex items-center gap-2 rounded-[14px] bg-[rgba(242,242,242,1)] px-6 py-[15px] font-manrope text-base font-medium leading-none tracking-[-0.32px] text-black transition-colors hover:bg-[rgba(242,242,242,0.8)]"
      >
        View All Project
        <ChevronRight className="h-5 w-5" />
      </a>
      <div id="projects">
      {projects.map((project) => (
        <ProjectCard
          id={project.id}
          title={project.title}
          description={project.description}
          titleImageUrl={project.titleImageUrl}
        />
      ))}
      </div>
      <h3 className="mt-24 w-full max-w-4xl font-manrope text-2xl font-semibold text-black">
        Work Experience
      </h3>
      <div className="mt-6 flex w-full justify-center">
        <div className="w-full max-w-4xl">
          {/* Desktop grid, mobile stacked */}
          <div className="hidden grid-cols-3 gap-x-12 gap-y-6 md:grid">
            {/* Row 1 */}
            <div className="flex items-center justify-center font-manrope text-[24px] font-normal text-[rgba(179,179,179,1)]">
              Mar 2025 - Present
            </div>
            <div className="flex items-center justify-center font-manrope text-[24px] font-normal text-[rgba(90,90,90,1)]">
              Product Designer Intern at
            </div>
            <div className="flex items-center justify-center">
              <KodabyteCompanyBadge />
            </div>
            {/* Row 2 */}
            <div className="flex items-center justify-center font-manrope text-[24px] font-normal text-[rgba(179,179,179,1)]">
              Oct 2024 - Feb 2025
            </div>
            <div className="flex items-center justify-center font-manrope text-[24px] font-normal text-[rgba(90,90,90,1)]">
              Product Designer Intern at
            </div>
            <div className="flex items-center justify-center">
              <LevantateCompanyBadge />
            </div>
            {/* Row 3 */}
            <div className="flex items-center justify-center font-manrope text-[24px] font-normal text-[rgba(179,179,179,1)]">
              Jun 2024 - Oct 2024
            </div>
            <div className="flex items-center justify-center font-manrope text-[24px] font-normal text-[rgba(90,90,90,1)]">
              Product Designer Intern at
            </div>
            <div className="flex items-center justify-center">
              <MarketsMojoCompanyBadge />
            </div>
          </div>
          {/* Mobile stacked */}
          <div className="flex flex-col gap-8 md:hidden">
            {/* Row 1 */}
            <div className="flex flex-col items-center gap-1">
              <div className="font-manrope text-[20px] font-normal text-[rgba(179,179,179,1)]">
                Mar 2025 - Present
              </div>
              <div className="font-manrope text-[20px] font-normal text-[rgba(90,90,90,1)]">
                Product Designer Intern at
              </div>
              <div className="mt-2">
                <KodabyteCompanyBadge />
              </div>
            </div>
            {/* Row 2 */}
            <div className="flex flex-col items-center gap-1">
              <div className="font-manrope text-[20px] font-normal text-[rgba(179,179,179,1)]">
                Oct 2024 - Feb 2025
              </div>
              <div className="font-manrope text-[20px] font-normal text-[rgba(90,90,90,1)]">
                Product Designer Intern at
              </div>
              <div className="mt-2">
                <LevantateCompanyBadge />
              </div>
            </div>
            {/* Row 3 */}
            <div className="flex flex-col items-center gap-1">
              <div className="font-manrope text-[20px] font-normal text-[rgba(179,179,179,1)]">
                Jun 2024 - Oct 2024
              </div>
              <div className="font-manrope text-[20px] font-normal text-[rgba(90,90,90,1)]">
                Product Designer Intern at
              </div>
              <div className="mt-2">
                <MarketsMojoCompanyBadge />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
