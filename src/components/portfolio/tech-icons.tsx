import type { IconType } from "react-icons";
import { FaJava } from "react-icons/fa";
import {
  FiBox,
  FiCpu,
  FiDatabase,
  FiHardDrive,
  FiLayers,
  FiWifi,
} from "react-icons/fi";
import {
  SiC,
  SiCplusplus,
  SiCss,
  SiDocker,
  SiExpress,
  SiGit,
  SiGithub,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { TbApi, TbBinaryTree, TbChartArea, TbSitemap } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";

type Tech = {
  Icon: IconType;
  /** Brand colour. Omitted where the brand mark is black/white and would
   *  disappear in one of the two themes - those inherit the text colour. */
  color?: string;
};

export const techMeta: Record<string, Tech> = {
  C: { Icon: SiC, color: "#659AD2" },
  "C++": { Icon: SiCplusplus, color: "#00599C" },
  Java: { Icon: FaJava, color: "#E76F00" },
  Python: { Icon: SiPython, color: "#3776AB" },
  JavaScript: { Icon: SiJavascript, color: "#E8B207" },
  TypeScript: { Icon: SiTypescript, color: "#3178C6" },

  React: { Icon: SiReact, color: "#38BDF8" },
  "Next.js": { Icon: SiNextdotjs },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#06B6D4" },
  HTML: { Icon: SiHtml5, color: "#E34F26" },
  CSS: { Icon: SiCss, color: "#8B5CF6" },
  "Framer Motion": { Icon: SiReact, color: "#E535AB" },

  "Node.js": { Icon: SiNodedotjs, color: "#43A047" },
  "Express.js": { Icon: SiExpress },
  Express: { Icon: SiExpress },
  "REST API": { Icon: TbApi, color: "#0EA5E9" },
  "API Design": { Icon: FiLayers, color: "#8B5CF6" },
  "OpenAI API": { Icon: TbApi, color: "#10A37F" },
  "GitHub API": { Icon: SiGithub },
  "Chart.js": { Icon: FiCpu, color: "#FF6384" },

  Supabase: { Icon: SiSupabase, color: "#3ECF8E" },
  Recharts: { Icon: TbChartArea, color: "#FF6384" },

  MySQL: { Icon: SiMysql, color: "#4479A1" },
  MongoDB: { Icon: SiMongodb, color: "#47A248" },
  PostgreSQL: { Icon: SiPostgresql, color: "#4169E1" },

  Git: { Icon: SiGit, color: "#F05032" },
  GitHub: { Icon: SiGithub },
  "VS Code": { Icon: VscVscode, color: "#0098FF" },
  Vercel: { Icon: SiVercel },
  Linux: { Icon: SiLinux, color: "#D9A520" },

  "Data Structures": { Icon: TbBinaryTree, color: "#8B5CF6" },
  Algorithms: { Icon: FiCpu, color: "#EC4899" },
  OOP: { Icon: FiBox, color: "#F59E0B" },
  DBMS: { Icon: FiDatabase, color: "#0EA5E9" },
  "Operating Systems": { Icon: FiHardDrive, color: "#64748B" },
  "Computer Networks": { Icon: FiWifi, color: "#10B981" },

  GraphQL: { Icon: SiGraphql, color: "#E10098" },
  Docker: { Icon: SiDocker, color: "#2496ED" },
  "System Design": { Icon: TbSitemap, color: "#14B8A6" },
};
