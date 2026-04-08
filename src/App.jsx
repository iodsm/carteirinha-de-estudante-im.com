import React, { useState } from 'react';
import StudentCard from './components/StudentCard';
import studentPhoto from './assets/ielris.png';

function App() {
  const [studentData, setStudentData] = useState({
    name: 'IELRIS MARQUES',
    institution: 'PUC MINAS',
    course: 'CIÊNCIAS DA COMPUTAÇÃO',
    cpf: '150.451.206-54',
    matricula: '79264522',
    expiration: '12/2026',
    usageCode: '40G-AM2F8',
    photo: studentPhoto
  });

  return (
    <div className="h-screen w-screen overflow-hidden">
      <StudentCard data={studentData} />
    </div>
  );
}

export default App;
