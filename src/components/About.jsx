import React from 'react';
import { FaDownload, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const About = () => {
  return (
    <section id="about" className="min-h-screen flex items-center pt-16">
      <div className="section-padding max-width w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <p className="text-green-600 font-medium">¡Hola! Soy</p>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-800">
                Desarrollador
                <span className="block text-gradient">Full Stack</span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                Especializado en tecnologías <strong>MERN</strong> (MongoDB, Express, React, Node.js) 
                y <strong>Python</strong>. Creo aplicaciones web modernas, escalables y centradas 
                en la experiencia del usuario.
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-gray-600">
                Con experiencia en desarrollo frontend y backend, me enfoco en crear 
                soluciones completas que combinan diseño elegante con funcionalidad robusta. 
                Apasionado por las mejores prácticas de código y la mejora continua.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <button className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors card-hover">
                <FaDownload size={16} />
                Descargar CV
              </button>
              <button className="flex items-center gap-2 border border-green-600 text-green-600 px-6 py-3 rounded-lg hover:bg-green-50 transition-colors card-hover">
                Ver Proyectos
              </button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              <a
                href="#"
                className="p-3 bg-gray-100 text-gray-600 rounded-lg hover:bg-green-100 hover:text-green-600 transition-colors card-hover"
              >
                <FaGithub size={20} />
              </a>
              <a
                href="#"
                className="p-3 bg-gray-100 text-gray-600 rounded-lg hover:bg-green-100 hover:text-green-600 transition-colors card-hover"
              >
                <FaLinkedin size={20} />
              </a>
              <a
                href="#"
                className="p-3 bg-gray-100 text-gray-600 rounded-lg hover:bg-green-100 hover:text-green-600 transition-colors card-hover"
              >
                <FaEnvelope size={20} />
              </a>
            </div>
          </div>

          {/* Profile Image/Illustration */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-80 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center">
                <div className="w-64 h-64 bg-gradient-to-br from-green-600 to-green-700 rounded-full flex items-center justify-center text-white text-6xl font-bold">
                  &lt;/&gt;
                </div>
              </div>
              {/* Floating elements */}
              <div className="absolute top-4 right-4 w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 font-bold">
                React
              </div>
              <div className="absolute bottom-4 left-4 w-16 h-16 bg-yellow-100 rounded-lg flex items-center justify-center text-yellow-600 font-bold">
                JS
              </div>
              <div className="absolute top-1/2 -left-8 w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center text-green-600 font-bold">
                Node
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;