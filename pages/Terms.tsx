import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Terms: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen px-6 py-8 max-w-3xl mx-auto pb-24">
      <button onClick={() => navigate(-1)} className="flex items-center text-slate-500 hover:text-slate-900 mb-6">
        <ArrowLeft size={20} className="mr-2" /> Volver
      </button>
      
      <h1 className="text-3xl font-bold text-slate-900 mb-6">Términos y Condiciones</h1>
      
      <div className="prose prose-slate prose-lg">
        <p>Bienvenido a CourtConnect. Al utilizar nuestra aplicación, aceptas los siguientes términos y condiciones.</p>
        
        <h3>1. Reservas y Cancelaciones</h3>
        <p>Las reservas realizadas a través de la aplicación son compromisos firmes. Las cancelaciones deben realizarse con al menos 24 horas de antelación para recibir un reembolso completo, sujeto a las políticas individuales de cada club.</p>
        
        <h3>2. Responsabilidad del Usuario</h3>
        <p>Los usuarios son responsables de su comportamiento en las instalaciones del club. CourtConnect no se hace responsable por lesiones o daños ocurridos durante el uso de las instalaciones.</p>
        
        <h3>3. Privacidad de Datos</h3>
        <p>Respetamos tu privacidad. Tus datos personales solo se utilizarán para gestionar tus reservas y mejorar tu experiencia en la aplicación.</p>

        <h3>4. Pagos</h3>
        <p>Todos los pagos se procesan de forma segura. Los precios mostrados son finales e incluyen impuestos aplicables.</p>
      </div>
    </div>
  );
};

export default Terms;