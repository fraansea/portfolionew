import { ProjectHero } from "@/components/projects/ProjectHero";
import { ProjectSection } from "@/components/projects/ProjectSection";
import { getProjects } from "@/lib/projectData";
import { useParams } from "react-router-dom";
import NotFound from "../NotFound";
const ProjectDetails = () => {
  const { id } = useParams<{ id: string }>();
  const project = getProjects().find((project) => project.id == id);
  if (!project) return <NotFound />;
  return (
    <div className="flex w-[510px] max-w-full flex-col items-stretch px-8 md:px-0">
      <ProjectHero
        title={project.title}
        live_link={project.live_link}
        main_img={project.titleImageUrl}
        type={project.type}
      />

      <ProjectSection {...project} />
    </div>
  );
};

export default ProjectDetails;
