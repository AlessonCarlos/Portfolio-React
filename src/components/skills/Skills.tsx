import type { ReactNode } from "react";
import {
  SiTypescript, SiJavascript, SiNodedotjs, SiNestjs, SiMysql, SiPostgresql, SiGit, SiGithub, SiLinux,
  SiReact, SiTailwindcss, SiSpringboot, SiHibernate, SiSwagger, SiApachemaven, SiPython, SiFastapi,
  SiAngular, SiHtml5, SiCss, SiJira, SiCucumber, SiSalesforce, SiJson,
} from "react-icons/si";
import { FaAws, FaJava, FaDatabase, FaTheaterMasks } from "react-icons/fa";
import { DiMsqlServer } from "react-icons/di";
import { TbBrandVscode, TbLayoutKanban, TbChecklist } from "react-icons/tb";

const ic = "w-6 h-6 sm:w-8 sm:h-8";

interface Tech {
  name: string;
  icon: ReactNode;
}

interface Category {
  title: string;
  techs: Tech[];
}

const categories: Category[] = [
  {
    title: "Back-end",
    techs: [
      { name: "Java 17", icon: <FaJava className={`${ic} text-orange-500`} /> },
      { name: "Spring Boot", icon: <SiSpringboot className={`${ic} text-green-500`} /> },
      { name: "JPA / Hibernate", icon: <SiHibernate className={`${ic} text-amber-600`} /> },
      { name: "APIs REST / JSON", icon: <SiJson className={`${ic} text-gray-300`} /> },
      { name: "Swagger / OpenAPI", icon: <SiSwagger className={`${ic} text-lime-400`} /> },
      { name: "Maven", icon: <SiApachemaven className={`${ic} text-red-500`} /> },
      { name: "Node.js", icon: <SiNodedotjs className={`${ic} text-green-400`} /> },
      { name: "NestJS", icon: <SiNestjs className={`${ic} text-red-500`} /> },
      { name: "Python / FastAPI", icon: <><SiPython className={`${ic} text-yellow-300`} /><SiFastapi className={`${ic} text-teal-400`} /></> },
    ],
  },
  {
    title: "Front-end",
    techs: [
      { name: "TypeScript", icon: <SiTypescript className={`${ic} text-blue-600`} /> },
      { name: "JavaScript", icon: <SiJavascript className={`${ic} text-yellow-400`} /> },
      { name: "Angular", icon: <SiAngular className={`${ic} text-red-600`} /> },
      { name: "React", icon: <SiReact className={`${ic} text-sky-400`} /> },
      { name: "Tailwind", icon: <SiTailwindcss className={`${ic} text-sky-600`} /> },
      { name: "HTML5 / CSS3", icon: <><SiHtml5 className={`${ic} text-orange-600`} /><SiCss className={`${ic} text-blue-500`} /></> },
    ],
  },
  {
    title: "Banco de dados",
    techs: [
      { name: "MySQL", icon: <SiMysql className={`${ic} text-blue-500`} /> },
      { name: "PostgreSQL", icon: <SiPostgresql className={`${ic} text-sky-500`} /> },
      { name: "SQL Server", icon: <DiMsqlServer className={`${ic} text-red-500`} /> },
      { name: "H2 / Modelagem", icon: <FaDatabase className={`${ic} text-slate-300`} /> },
    ],
  },
  {
    title: "Qualidade (QA)",
    techs: [
      { name: "Playwright", icon: <FaTheaterMasks className={`${ic} text-green-500`} /> },
      { name: "BDD / Gherkin", icon: <SiCucumber className={`${ic} text-green-400`} /> },
      { name: "Casos de teste", icon: <TbChecklist className={`${ic} text-sky-400`} /> },
      { name: "Jira · Zephyr · Xray", icon: <SiJira className={`${ic} text-blue-500`} /> },
    ],
  },
  {
    title: "Cloud, CRM e Ferramentas",
    techs: [
      { name: "Salesforce", icon: <SiSalesforce className={`${ic} text-sky-400`} /> },
      { name: "AWS", icon: <FaAws className={`${ic} text-orange-400`} /> },
      { name: "Git / GitHub", icon: <><SiGit className={`${ic} text-orange-500`} /><SiGithub className={`${ic} text-gray-400`} /></> },
      { name: "Linux / Terminal", icon: <SiLinux className={`${ic} text-white`} /> },
      { name: "VS Code", icon: <TbBrandVscode className={`${ic} text-sky-500`} /> },
      { name: "Scrum / Kanban", icon: <TbLayoutKanban className={`${ic} text-violet-400`} /> },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-slate-900 py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-10 text-center sm:text-left">Habilidades</h2>

        {categories.map((category) => (
          <div key={category.title} className="mb-10">
            <h3 className="text-lg sm:text-xl font-semibold text-sky-400 mb-4 text-center sm:text-left">
              {category.title}
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
              {category.techs.map((tech) => (
                <div
                  key={tech.name}
                  className="bg-gradient-to-br from-slate-800 to-slate-700 p-4 sm:p-6 rounded-xl flex flex-col items-center justify-center hover:scale-105 hover:shadow-2xl transition-transform duration-300"
                >
                  <div className="flex gap-2 mb-2">{tech.icon}</div>
                  <span className="text-white font-semibold text-center text-sm sm:text-base">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
