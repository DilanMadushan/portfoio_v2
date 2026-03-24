import { useScrollReveal } from "@/hooks/useScrollReveal";

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

interface Skill {
  name: string;
  icon: string;
  invert?: boolean;
}

const categories: { title: string; skills: Skill[] }[] = [
  {
    title: "Languages",
    skills: [
      { name: "Java", icon: `${DEVICON}/java/java-original.svg` },
      { name: "JavaScript", icon: `${DEVICON}/javascript/javascript-original.svg` },
      { name: "TypeScript", icon: `${DEVICON}/typescript/typescript-original.svg` },
      { name: "Python", icon: `${DEVICON}/python/python-original.svg` },
      { name: "PHP", icon: `${DEVICON}/php/php-original.svg` },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Spring Boot", icon: `${DEVICON}/spring/spring-original.svg` },
      { name: "Spring", icon: `${DEVICON}/spring/spring-original.svg` },
      { name: "Node.js", icon: `${DEVICON}/nodejs/nodejs-original.svg` },
      { name: "Express", icon: `${DEVICON}/express/express-original.svg`, invert: true },
      { name: "Hibernate", icon: `${DEVICON}/hibernate/hibernate-original.svg` },
      { name: "Maven", icon: `${DEVICON}/maven/maven-original.svg` },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: `${DEVICON}/react/react-original.svg` },
      { name: "Angular", icon: `${DEVICON}/angularjs/angularjs-original.svg` },
      { name: "React Native", icon: `${DEVICON}/react/react-original.svg` },
      { name: "Redux", icon: `${DEVICON}/redux/redux-original.svg` },
      { name: "Tailwind CSS", icon: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
      { name: "HTML5", icon: `${DEVICON}/html5/html5-original.svg` },
      { name: "CSS3", icon: `${DEVICON}/css3/css3-original.svg` },
    ],
  },
  {
    title: "Databases & Tools",
    skills: [
      { name: "MySQL", icon: `${DEVICON}/mysql/mysql-original.svg` },
      { name: "MongoDB", icon: `${DEVICON}/mongodb/mongodb-original.svg` },
      { name: "Prisma", icon: `${DEVICON}/prisma/prisma-original.svg`, invert: true },
      { name: "Git", icon: `${DEVICON}/git/git-original.svg` },
      { name: "GitHub", icon: `${DEVICON}/github/github-original.svg`, invert: true },
      { name: "IntelliJ", icon: `${DEVICON}/intellij/intellij-original.svg` },
      { name: "VS Code", icon: `${DEVICON}/vscode/vscode-original.svg` },
    ],
  },
];

const SkillsSection = () => {
  const ref = useScrollReveal();

  return (
    <section id="skills" className="py-24 md:py-32 bg-dark grid-pattern relative">
      <div ref={ref} className="reveal max-w-7xl mx-auto px-6">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-orange/60 mb-2 block">Technical Arsenal</span>
        <h2 className="font-heading text-5xl md:text-6xl text-foreground mb-16">
          MY <span className="text-orange">SKILLS</span>
        </h2>

        <div className="flex flex-col gap-14">
          {categories.map((cat) => (
            <div key={cat.title}>
              <h3 className="font-heading text-2xl text-foreground mb-1">{cat.title}</h3>
              <div className="w-10 h-0.5 bg-orange mb-6" />
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {cat.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="skill-card relative bg-dark-3/60 border border-orange/10 p-4 flex flex-col items-center gap-3 hover:-translate-y-1 hover:border-orange/30 transition-all overflow-hidden"
                  >
                    <img
                      src={skill.icon}
                      alt={skill.name}
                      className={`w-10 h-10 ${skill.invert ? "icon-invert" : ""}`}
                      loading="lazy"
                    />
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground text-center">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
