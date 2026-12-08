export interface SkillItem {
   name: string;
   icon: string;
   bg: string;
   border: string;
   textColor: string;
}

export interface SkillCategory {
   key: string;
   accent: string;
   skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
   {
      key: "devops",
      accent: "bg-sky-400",
      skills: [
         {
            name: "Ansible",
            icon: "/svgs/ansible.svg",
            bg: "bg-red-500/10",
            border: "hover:border-red-500",
            textColor: "text-red-400",
         },
         {
            name: "Grafana",
            icon: "/svgs/grafana.svg",
            bg: "bg-orange-400/10",
            border: "hover:border-orange-400",
            textColor: "text-orange-400",
         },
         // {
         //    name: "Terraform",
         //    icon: "/svgs/terraform.svg",
         //    bg: "bg-green-400/10",
         //    border: "hover:border-green-400",
         //    textColor: "text-green-400",
         // },
         {
            name: "Prometheus",
            icon: "/svgs/prometheus.svg",
            bg: "bg-green-500/10",
            border: "hover:border-green-500",
            textColor: "text-green-400",
         },
         {
            name: "Docker",
            icon: "/svgs/docker.svg",
            bg: "bg-blue-300/10",
            border: "hover:border-blue-300",
            textColor: "text-blue-300",
         },
         {
            name: "Cisco",
            icon: "/svgs/cisco.svg",
            bg: "bg-blue-500/10",
            border: "hover:border-blue-500",
            textColor: "text-blue-400",
         },
         {
            name: "Kubernetes",
            icon: "/svgs/kubernetes.svg",
            bg: "bg-blue-600/10",
            border: "hover:border-blue-600",
            textColor: "text-blue-500",
         },
         {
            name: "Azure",
            icon: "/svgs/azure.svg",
            bg: "bg-blue-700/10",
            border: "hover:border-blue-700",
            textColor: "text-blue-400",
         },
         {
            name: "GitHub Actions",
            icon: "/svgs/github_actions.svg",
            bg: "bg-gray-300/10",
            border: "hover:border-gray-300",
            textColor: "text-gray-300",
         },
         {
            name: "Google Cloud",
            icon: "/svgs/gcp.svg",
            bg: "bg-gray-400/10",
            border: "hover:border-gray-400",
            textColor: "text-gray-300",
         },
         {
            name: "Linux",
            icon: "/svgs/linux.svg",
            bg: "bg-gray-500/10",
            border: "hover:border-gray-500",
            textColor: "text-gray-400",
         },
         {
            name: "Bash",
            icon: "/svgs/bash.svg",
            bg: "bg-gray-500/10",
            border: "hover:border-gray-500",
            textColor: "text-gray-400",
         },
         // {
         //    name: "Jenkins",
         //    icon: "/svgs/jenkins.svg",
         //    bg: "bg-gray-500/10",
         //    border: "hover:border-gray-500",
         //    textColor: "text-gray-400",
         // },
      ],
   },
   {
      key: "backend",
      accent: "bg-emerald-400",
      skills: [
         // {
         //    name: "Redis",
         //    icon: "/svgs/redis.svg",
         //    bg: "bg-red-400/10",
         //    border: "hover:border-red-400",
         //    textColor: "text-red-400",
         // },
         {
            name: "Python",
            icon: "/svgs/python.svg",
            bg: "bg-yellow-300/10",
            border: "hover:border-yellow-300",
            textColor: "text-yellow-300",
         },
         {
            name: "JWT",
            icon: "/svgs/jwt.svg",
            bg: "bg-yellow-400/10",
            border: "hover:border-yellow-400",
            textColor: "text-yellow-400",
         },
         // {
         //    name: "MongoDB",
         //    icon: "/svgs/mongodb.svg",
         //    bg: "bg-green-300/10",
         //    border: "hover:border-green-300",
         //    textColor: "text-green-300",
         // },
         // {
         //    name: "Mongoose",
         //    icon: "/svgs/mongoose.svg",
         //    bg: "bg-green-300/10",
         //    border: "hover:border-green-300",
         //    textColor: "text-green-300",
         // },
         {
            name: "Django",
            icon: "/svgs/django.svg",
            bg: "bg-green-400/10",
            border: "hover:border-green-400",
            textColor: "text-green-400",
         },
         {
            name: "Node.js",
            icon: "/svgs/nodejs.svg",
            bg: "bg-green-500/10",
            border: "hover:border-green-500",
            textColor: "text-green-400",
         },
         {
            name: "Spring Boot",
            icon: "/svgs/spring_boot.svg",
            bg: "bg-green-500/10",
            border: "hover:border-green-500",
            textColor: "text-green-400",
         },
         {
            name: "Hibernate",
            icon: "/svgs/hibernate.svg",
            bg: "bg-green-500/10",
            border: "hover:border-green-500",
            textColor: "text-green-400",
         },
         // {
         //    name: "Go",
         //    icon: "/svgs/go.svg",
         //    bg: "bg-cyan-400/10",
         //    border: "hover:border-cyan-400",
         //    textColor: "text-cyan-400",
         // },
         {
            name: "PostgreSQL",
            icon: "/svgs/pgsql.svg",
            bg: "bg-sky-400/10",
            border: "hover:border-sky-400",
            textColor: "text-sky-400",
         },
         {
            name: "MySQL",
            icon: "/svgs/mysql.svg",
            bg: "bg-blue-400/10",
            border: "hover:border-blue-400",
            textColor: "text-blue-400",
         },
         // {
         //    name: "Prisma",
         //    icon: "/svgs/prisma.svg",
         //    bg: "bg-blue-500/10",
         //    border: "hover:border-blue-500",
         //    textColor: "text-blue-400",
         // },
         {
            name: "Sequelize",
            icon: "/svgs/sequelize.svg",
            bg: "bg-blue-500/10",
            border: "hover:border-blue-500",
            textColor: "text-blue-400",
         },
         {
            name: "C++",
            icon: "/svgs/cpp.svg",
            bg: "bg-blue-600/10",
            border: "hover:border-blue-600",
            textColor: "text-blue-400",
         },
         {
            name: "Java",
            icon: "/svgs/java.svg",
            bg: "bg-white/10",
            border: "hover:border-white",
            textColor: "text-white",
         },
         {
            name: "Express",
            icon: "/svgs/express.svg",
            bg: "bg-gray-300/10",
            border: "hover:border-gray-300",
            textColor: "text-gray-300",
         },
      ],
   },
   {
      key: "frontend",
      accent: "bg-violet-400",
      skills: [
         {
            name: "HTML",
            icon: "/svgs/html.svg",
            bg: "bg-orange-500/10",
            border: "hover:border-orange-500",
            textColor: "text-orange-400",
         },
         {
            name: "JavaScript",
            icon: "/svgs/javascript.svg",
            bg: "bg-yellow-400/10",
            border: "hover:border-yellow-400",
            textColor: "text-yellow-400",
         },
         {
            name: "Tailwind CSS",
            icon: "/svgs/tailwind.svg",
            bg: "bg-teal-400/10",
            border: "hover:border-teal-400",
            textColor: "text-teal-400",
         },
         {
            name: "React",
            icon: "/svgs/react.svg",
            bg: "bg-sky-300/10",
            border: "hover:border-sky-300",
            textColor: "text-sky-300",
         },
         {
            name: "CSS",
            icon: "/svgs/css.svg",
            bg: "bg-blue-500/10",
            border: "hover:border-blue-500",
            textColor: "text-blue-400",
         },
         {
            name: "TypeScript",
            icon: "/svgs/typescript.svg",
            bg: "bg-sky-600/10",
            border: "hover:border-sky-600",
            textColor: "text-sky-400",
         },
         {
            name: "Next.js",
            icon: "/svgs/nextjs.svg",
            bg: "bg-gray-400/10",
            border: "hover:border-gray-400",
            textColor: "text-gray-300",
         },
      ],
   },
   {
      key: "tools",
      accent: "bg-amber-400",
      skills: [
         {
            name: "Postman",
            icon: "/svgs/postman.svg",
            bg: "bg-orange-300/10",
            border: "hover:border-orange-300",
            textColor: "text-orange-300",
         },
         {
            name: "Git",
            icon: "/svgs/git.svg",
            bg: "bg-orange-400/10",
            border: "hover:border-orange-400",
            textColor: "text-orange-400",
         },
         {
            name: "SonarQube",
            icon: "/svgs/sonarqube.svg",
            bg: "bg-white/10",
            border: "hover:border-white",
            textColor: "text-white",
         },
         {
            name: "GitHub",
            icon: "/svgs/github.svg",
            bg: "bg-gray-300/10",
            border: "hover:border-gray-300",
            textColor: "text-gray-300",
         },
      ],
   },
];

export default SKILL_CATEGORIES;
