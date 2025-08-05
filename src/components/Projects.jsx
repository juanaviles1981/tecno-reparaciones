import React, { useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaReact, FaNodeJs, FaPython } from 'react-icons/fa';
import { SiMongodb, SiExpress, SiDjango, SiPostgresql, SiTailwindcss } from 'react-icons/si';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'E-commerce Full Stack',
      description: 'Plataforma de comercio electrónico completa con carrito, pagos, gestión de inventario y panel administrativo.',
      image: '/api/placeholder/400/250',
      tags: ['React', 'Node.js', 'MongoDB', 'Express'],
      category: 'mern',
      technologies: [
        <FaReact className="text-blue-500" />,
        <FaNodeJs className="text-green-500" />,
        <SiMongodb className="text-green-600" />,
        <SiExpress className="text-gray-600" />
      ],
      github: '#',
      demo: '#',
      features: ['Autenticación JWT', 'Pagos con Stripe', 'Panel Admin', 'Responsive Design']
    },
    {
      id: 2,
      title: 'Sistema de Gestión CRM',
      description: 'CRM empresarial para gestión de clientes, ventas y seguimiento de leads con dashboard analítico.',
      image: '/api/placeholder/400/250',
      tags: ['Python', 'Django', 'PostgreSQL', 'React'],
      category: 'python',
      technologies: [
        <FaPython className="text-blue-400" />,
        <SiDjango className="text-green-700" />,
        <SiPostgresql className="text-blue-600" />,
        <FaReact className="text-blue-500" />
      ],
      github: '#',
      demo: '#',
      features: ['Dashboard Analytics', 'API REST', 'Filtros Avanzados', 'Exportación de Datos']
    },
    {
      id: 3,
      title: 'Red Social de Desarrolladores',
      description: 'Plataforma social para desarrolladores con posts, comentarios, perfiles y sistema de seguimiento.',
      image: '/api/placeholder/400/250',
      tags: ['MERN', 'Socket.io', 'JWT', 'Cloudinary'],
      category: 'mern',
      technologies: [
        <FaReact className="text-blue-500" />,
        <FaNodeJs className="text-green-500" />,
        <SiMongodb className="text-green-600" />,
        <SiExpress className="text-gray-600" />
      ],
      github: '#',
      demo: '#',
      features: ['Chat en Tiempo Real', 'Subida de Imágenes', 'Sistema de Likes', 'Notificaciones']
    },
    {
      id: 4,
      title: 'API de Análisis de Datos',
      description: 'API robusta para procesamiento y análisis de grandes volúmenes de datos con visualizaciones.',
      image: '/api/placeholder/400/250',
      tags: ['Python', 'FastAPI', 'Pandas', 'PostgreSQL'],
      category: 'python',
      technologies: [
        <FaPython className="text-blue-400" />,
        <SiPostgresql className="text-blue-600" />
      ],
      github: '#',
      demo: '#',
      features: ['FastAPI', 'Procesamiento de CSV', 'Gráficos Interactivos', 'Documentación Auto']
    },
    {
      id: 5,
      title: 'Dashboard de Criptomonedas',
      description: 'Dashboard en tiempo real para seguimiento de precios de criptomonedas con alertas y portfolio.',
      image: '/api/placeholder/400/250',
      tags: ['React', 'Node.js', 'WebSockets', 'Chart.js'],
      category: 'mern',
      technologies: [
        <FaReact className="text-blue-500" />,
        <FaNodeJs className="text-green-500" />,
        <SiTailwindcss className="text-cyan-500" />
      ],
      github: '#',
      demo: '#',
      features: ['Datos en Tiempo Real', 'Portfolio Tracking', 'Alertas de Precio', 'Gráficos Avanzados']
    },
    {
      id: 6,
      title: 'Sistema de Inventario',
      description: 'Sistema completo de gestión de inventario con códigos QR, reportes y control de stock.',
      image: '/api/placeholder/400/250',
      tags: ['Python', 'Django', 'React', 'PostgreSQL'],
      category: 'python',
      technologies: [
        <FaPython className="text-blue-400" />,
        <SiDjango className="text-green-700" />,
        <FaReact className="text-blue-500" />,
        <SiPostgresql className="text-blue-600" />
      ],
      github: '#',
      demo: '#',
      features: ['Códigos QR', 'Reportes PDF', 'Control de Stock', 'Multi-usuario']
    }
  ];

  const filters = [
    { id: 'all', label: 'Todos' },
    { id: 'mern', label: 'MERN Stack' },
    { id: 'python', label: 'Python' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="section-padding max-width">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            Mis <span className="text-gradient">Proyectos</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Una selección de proyectos que demuestran mis habilidades en desarrollo full stack
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === filter.id
                    ? 'bg-green-600 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-green-50 hover:text-green-600'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-xl overflow-hidden shadow-sm card-hover"
            >
              {/* Project Image */}
              <div className="h-48 bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center">
                <div className="text-4xl text-green-600 font-bold">
                  {project.title.split(' ')[0]}
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex gap-2 mb-4">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="text-xl">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Features */}
                <div className="mb-4">
                  <ul className="text-sm text-gray-600 space-y-1">
                    {project.features.slice(0, 3).map((feature, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    className="flex items-center gap-2 text-gray-600 hover:text-green-600 text-sm font-medium transition-colors"
                  >
                    <FaGithub size={16} />
                    Código
                  </a>
                  <a
                    href={project.demo}
                    className="flex items-center gap-2 text-gray-600 hover:text-green-600 text-sm font-medium transition-colors"
                  >
                    <FaExternalLinkAlt size={14} />
                    Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-xl p-8 shadow-sm">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              ¿Tienes un proyecto en mente?
            </h3>
            <p className="text-gray-600 mb-6">
              Transformemos tu idea en una aplicación web excepcional
            </p>
            <button className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors card-hover">
              Hablemos de tu proyecto
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;