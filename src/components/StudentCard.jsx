import React, { useState } from 'react';

import dneLogo from '../assets/Logo-dne-degrade.png';
import qrCodeImg from '../assets/Screenshot_1.png';
import uneLogo from '../assets/une-logo-0.png';

const StudentCard = ({ data }) => {
  const { name, photo, institution, course, cpf, matricula, expiration, usageCode } = data;
  const [isPhotoExpanded, setIsPhotoExpanded] = useState(false);
  const [isReloading, setIsReloading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleLogoClick = () => {
    setIsReloading(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          window.location.reload();
          return 100;
        }
        return prev + 2; // Incremento de progresso
      });
    }, 20); // Velocidade da barra
  };

  const handlePhotoClick = () => {
    setIsPhotoExpanded(true);
  };

  const handleCloseExpandedPhoto = (e) => {
    // Fecha apenas se clicar fora da imagem (no overlay)
    if (e.target === e.currentTarget) {
      setIsPhotoExpanded(false);
    }
  };

  return (
    <div className="w-full h-full bg-[#8FDABB] relative text-slate-900 font-sans overflow-hidden">
      {/* Background design elements */}
      <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-[#9BEBCF] to-[#7AC9AA] opacity-50 z-0"></div>
      
      {/* Diagonal Stripes Pattern */}
      <div 
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 8px,
            rgba(255, 255, 255, 0.5) 8px,
            rgba(255, 255, 255, 0.5) 9px
          )`
        }}
      ></div>
      
      {/* Reloading Overlay */}
      {isReloading && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#8FDABB]/90 backdrop-blur-md">
          <div className="w-64 h-2 bg-white/30 rounded-full overflow-hidden">
            <div 
              className="h-full bg-slate-900 transition-all duration-75 ease-linear"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="mt-4 text-slate-900 font-bold animate-pulse">Carregando...</p>
        </div>
      )}

      {/* Expanded Photo Overlay */}
      {isPhotoExpanded && (
        <div 
          className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={handleCloseExpandedPhoto}
        >
          <div className="relative w-3/4 max-w-sm aspect-[3/4] rounded-xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
             {photo && <img src={photo} alt="Foto expandida" className="w-full h-full object-cover" />}
             <button 
               className="absolute top-4 right-4 bg-white/20 text-white rounded-full p-2 hover:bg-white/40 transition-colors"
               onClick={() => setIsPhotoExpanded(false)}
             >
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
               </svg>
             </button>
          </div>
        </div>
      )}

      <div className="relative z-10 flex flex-col h-full p-8 max-w-md mx-auto justify-between">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="w-40 cursor-pointer active:opacity-80 transition-opacity" onClick={handleLogoClick}>
            <img src={dneLogo} alt="DNE Logo" className="w-full h-auto object-contain" />
          </div>
          <div className="flex gap-2">
            <div className="w-32 flex items-center justify-end">
              <img src={uneLogo} alt="UNE Logo" className="w-full h-auto object-contain" />
            </div>
          </div>
        </div>

        {/* Student Info & Photo */}
        <div className="flex justify-between items-center my-4">
          <div className="flex-1 pr-4">
            <div className="text-sm font-bold text-slate-800 mb-1">ALUNO</div>
            <h2 className="text-3xl font-black uppercase leading-tight break-words text-slate-900">{name}</h2>
          </div>
          <div 
            className="w-32 h-40 bg-gray-200 rounded-lg overflow-hidden border-4 border-white shadow-lg flex-shrink-0 cursor-pointer hover:scale-105 transition-transform"
            onClick={handlePhotoClick}
          >
            {photo ? (
              <img src={photo} alt="Foto do estudante" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-100">
                <span className="text-lg font-medium">Foto</span>
              </div>
            )}
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-y-6 gap-x-4 text-base flex-grow content-center">
          <div>
            <div className="text-xs font-bold text-slate-800 uppercase mb-1">Instituição</div>
            <div className="font-bold uppercase text-lg leading-tight">{institution}</div>
          </div>
          <div>
            <div className="text-xs font-bold text-slate-800 uppercase mb-1">Curso</div>
            <div className="font-bold uppercase text-lg leading-tight">{course}</div>
          </div>
          
          <div>
            <div className="text-xs font-bold text-slate-800 uppercase mb-1">CPF</div>
            <div className="font-bold tracking-wide text-lg">{cpf}</div>
          </div>
          <div>
            <div className="text-xs font-bold text-slate-800 uppercase mb-1">Matrícula</div>
            <div className="font-bold text-lg">{matricula}</div>
          </div>

          <div>
            <div className="text-xs font-bold text-slate-800 uppercase mb-1">Válido até</div>
            <div className="font-bold text-lg">{expiration}</div>
          </div>
          <div>
            <div className="text-xs font-bold text-slate-800 uppercase mb-1">Código de uso</div>
            <div className="font-bold text-lg">{usageCode}</div>
          </div>
        </div>

        {/* QR Code Area */}
        <div className="mt-4 mb-8 flex justify-center">
          <div className="bg-white p-2 rounded-xl shadow-xl">
             <img src={qrCodeImg} alt="QR Code" className="w-48 h-48 object-contain" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentCard;
