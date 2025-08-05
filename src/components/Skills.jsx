import React from 'react';
import { 
  FaReact, 
  FaNodeJs, 
  FaPython, 
  FaDatabase, 
  FaGitAlt, 
  FaDocker,
  FaAws
} from 'react-icons/fa';
import { 
  SiMongodb, 
  SiExpress, 
  SiJavascript, 
  SiTypescript,
  SiTailwindcss,
  SiPostgresql,
  SiDjango,
  SiFlask,
  SiFastapi,
  SiRedis,
  SiGraphql
} from 'react-icons/si';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: <FaReact className="text-blue-500" />,
      skills: [
        { name: 'React', icon: <FaReact className="text-blue-500" />, level: 90 },
        { name: 'JavaScript', icon: <SiJavascript className="text-yellow-500" />, level: 95 },
        { name: 'TypeScript', icon: <SiTypescript className="text-blue-600" />, level: 85 },
        { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-cyan-500" />, level: 90 },
      ]
    },
    {
      title: 'Backend',
      icon: <FaNodeJs className="text-green-500" />,
      skills: [
        { name: 'Node.js', icon: <FaNodeJs className="text-green-500" />, level: 90 },
        { name: 'Express', icon: <SiExpress className="text-gray-600" />, level: 88 },
        { name: 'Python', icon: <FaPython className="text-blue-400" />, level: 92 },
        { name: 'Django', icon: <SiDjango className="text-green-700" />, level: 85 },
        { name: 'FastAPI', icon: <SiFastapi className="text-teal-500" />, level: 80 },
      ]
    },
    {
      title: 'Base de Datos',
      icon: <FaDatabase className="text-orange-500" />,
      skills: [
        { name: 'MongoDB', icon: <SiMongodb className="text-green-500" />, level: 88 },
        { name: 'PostgreSQL', icon: <SiPostgresql className="text-blue-600" />, level: 85 },
        { name: 'Redis', icon: <SiRedis className="text-red-500" />, level: 75 },
        { name: 'GraphQL', icon: <SiGraphql className="text-pink-500" />, level: 80 },
      ]
    },
    {
      title: 'DevOps & Herramientas',
      icon: <FaGitAlt className="text-orange-600" />,
      skills: [
        { name: 'Git', icon: <FaGitAlt className="text-orange-600" />, level: 90 },
        { name: 'Docker', icon: <FaDocker className="text-blue-500" />, level: 80 },
        { name: 'AWS', icon: <FaAws className="text-orange-400" />, level: 75 },
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="section-padding max-width">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            Habilidades <span className="text-gradient">Técnicas</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Tecnologías y herramientas que domino para crear aplicaciones web completas y escalables
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="bg-gray-50 rounded-xl p-6 card-hover"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="text-2xl">{category.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{skill.icon}</span>
                      <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                      <span className="ml-auto text-xs text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-green-600 to-green-400 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Stack Principal: MERN + Python
            </h3>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Especializado en el stack MERN (MongoDB, Express.js, React, Node.js) para desarrollo 
              web completo, complementado con Python para backend robusto, análisis de datos y 
              automatización. Experiencia en arquitecturas de microservicios, APIs RESTful y GraphQL.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;