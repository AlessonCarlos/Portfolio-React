import React, { useState } from "react";
import {
    SiReact, SiNodedotjs, SiTailwindcss, SiTypescript, SiSpringboot, SiSwagger, SiPython,
    SiFastapi, SiJavascript, SiMysql,
} from "react-icons/si";
import { FaJava, FaAws, FaDatabase, FaTheaterMasks } from "react-icons/fa";

interface Project {
    id: number;
    name: string;
    description: string;
    liveUrl: string;
    url: string;
    techs: string[];
}

const techIcons: Record<string, React.ReactElement> = {
    React: React.createElement(SiReact, { className: "text-blue-400 w-6 h-6" }),
    Node: React.createElement(SiNodedotjs, { className: "text-green-400 w-6 h-6" }),
    Tailwind: React.createElement(SiTailwindcss, { className: "text-sky-400 w-6 h-6" }),
    TypeScript: React.createElement(SiTypescript, { className: "text-blue-600 w-6 h-6" }),
    Java: React.createElement(FaJava, { className: "text-orange-500 w-6 h-6" }),
    "Spring Boot": React.createElement(SiSpringboot, { className: "text-green-500 w-6 h-6" }),
    Swagger: React.createElement(SiSwagger, { className: "text-lime-400 w-6 h-6" }),
    H2: React.createElement(FaDatabase, { className: "text-slate-300 w-6 h-6" }),
    Playwright: React.createElement(FaTheaterMasks, { className: "text-green-500 w-6 h-6" }),
    Python: React.createElement(SiPython, { className: "text-yellow-300 w-6 h-6" }),
    FastAPI: React.createElement(SiFastapi, { className: "text-teal-400 w-6 h-6" }),
    JavaScript: React.createElement(SiJavascript, { className: "text-yellow-400 w-6 h-6" }),
    MySQL: React.createElement(SiMysql, { className: "text-blue-500 w-6 h-6" }),
    AWS: React.createElement(FaAws, { className: "text-orange-400 w-6 h-6" }),
};

function Projects() {
    const [projects] = useState<Project[]>([
        {
            id: 4,
            name: "Oficina API",
            description:
                "API REST para gestão de clientes de uma oficina mecânica, com CRUD completo, DTOs, validação de CPF e e-mail, CPF mascarado (LGPD) e documentação interativa via Swagger.",
            liveUrl: "",
            url: "https://github.com/AlessonCarlos/OficinaApi",
            techs: ["Java", "Spring Boot", "Swagger", "H2"],
        },
        {
            id: 5,
            name: "Automação de testes E2E",
            description:
                "20 testes automatizados em sites de treino (SauceDemo e outros), com Page Objects e refatoração de localizadores.",
            liveUrl: "",
            url: "https://github.com/AlessonCarlos/atividadeplaywright-",
            techs: ["Playwright", "TypeScript"],
        },
        {
            id: 6,
            name: "Delegacia Interativa 5.0",
            description:
                "Plataforma de atendimento digital com chatbot de IA, geolocalização e gestão de ocorrências. Deploy na AWS (EC2, S3, CloudFront, RDS) com MySQL normalizado (3FN).",
            liveUrl: "",
            url: "",
            techs: ["Python", "FastAPI", "JavaScript", "MySQL", "AWS"],
        },
        {
            id: 1,
            name: "ConectaCRM",
            description: "Sistema de gestão de leads para freelancers.",
            liveUrl: "https://front-crm-kappa.vercel.app/",
            url: "https://github.com/grupo-1234/front-CRM",
            techs: ["React", "Node", "Tailwind", "TypeScript"],
        },
        {
            id: 2,
            name: "Front RH",
            description: "Interface front-end de gestão de recursos humanos.",
            liveUrl: "https://front-rh-six.vercel.app/",
            url: "https://github.com/grupo-1234/front-rh",
            techs: ["React", "Tailwind"],
        },
        {
            id: 3,
            name: "Blog Pessoal",
            description: "Front de um Blog Pessoal feito com React e Tailwind",
            liveUrl: "https://front-blogpessoal-orpin.vercel.app/",
            url: "https://github.com/AlessonCarlos/front-blogpessoal",
            techs: ["React", "TypeScript", "Tailwind", "Node"],
        },
    ]);

    return React.createElement(
        "section", 
        { id: "projects", className: "bg-slate-900 py-20" },
        React.createElement(
            "div",
            { className: "max-w-6xl mx-auto px-6" },
            React.createElement(
                "h2",
                { className: "text-3xl font-bold text-white mb-10" },
                "Projetos"
            ),
            React.createElement(
                "div",
                { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6" },
                projects.map(project =>
                    React.createElement(
                        "div",
                        {
                            key: project.id,
                            className:
                                "bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-xl hover:scale-105 hover:shadow-2xl transition-transform duration-300",
                        },
                        React.createElement(
                            "h3",
                            { className: "text-xl font-bold text-sky-400 mb-2" },
                            project.name
                        ),
                        React.createElement(
                            "p",
                            { className: "text-gray-300 mb-4" },
                            project.description
                        ),
                        React.createElement(
                            "div",
                            { className: "flex flex-wrap gap-2 mb-4" },
                            project.techs.map(tech =>
                                React.createElement(
                                    "div",
                                    {
                                        key: tech,
                                        className:
                                            "flex items-center gap-1 bg-slate-700 px-2 py-1 rounded-full text-sm text-white",
                                    },
                                    techIcons[tech] || null,
                                    React.createElement("span", null, tech)
                                )
                            )
                        ),
                        React.createElement(
                            "div",
                            { className: "flex gap-4" },
                            project.liveUrl &&
                                React.createElement(
                                    "a",
                                    {
                                        href: project.liveUrl,
                                        target: "_blank",
                                        className:
                                            "bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-md font-semibold transition",
                                    },
                                    "Ver o site"
                                ),
                            project.url &&
                                React.createElement(
                                    "a",
                                    {
                                        href: project.url,
                                        target: "_blank",
                                        className:
                                            "bg-sky-600 hover:bg-sky-500 text-white px-4 py-2 rounded-md font-semibold transition",
                                    },
                                    "Ver no GitHub"
                                )
                        )
                    )
                )
            )
        )
    );
}
export default Projects