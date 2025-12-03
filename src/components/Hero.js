import { BookOpen, Cpu } from 'lucide-react';

export default function Hero() {
  return (
    <section id="inicio" className="pt-24 pb-16 bg-gradient-to-br from-purple-50 via-purple-100 to-purple-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-purple-600 rounded-full">
              <Cpu className="w-16 h-16 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Arquitectura de Computadoras
          </h1>
          
          <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Descubre los fundamentos de cómo funcionan las computadoras, desde sus componentes básicos hasta la computación paralela y más.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => document.getElementById('unidades').scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center gap-2 px-8 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors shadow-lg"
            >
              <BookOpen className="w-5 h-5" />
              Ver Unidades
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}