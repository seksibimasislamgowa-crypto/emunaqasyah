
import React, { useState, useEffect } from 'react';
import { MunaqasyahState, Student, Grade, Examiner } from './types';
import { INITIAL_EXAMINERS } from './constants';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import StudentManager from './components/StudentManager';
import ScoringSystem from './components/ScoringSystem';
import ResultsView from './components/ResultsView';

const STORAGE_KEY = 'munaqasyah_app_state';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [state, setState] = useState<MunaqasyahState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      students: [],
      examiners: INITIAL_EXAMINERS,
      grades: [],
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addStudent = (student: Student) => {
    setState(prev => ({
      ...prev,
      students: [...prev.students, student],
    }));
  };

  const deleteStudent = (id: string) => {
    if (window.confirm("Hapus data santri ini? Semua nilai terkait juga akan terhapus.")) {
      setState(prev => ({
        ...prev,
        students: prev.students.filter(s => s.id !== id),
        grades: prev.grades.filter(g => g.studentId !== id),
      }));
    }
  };

  const updateExaminer = (id: string, newName: string) => {
    setState(prev => ({
      ...prev,
      examiners: prev.examiners.map(ex => 
        ex.id === id ? { ...ex, name: newName } : ex
      ),
    }));
  };

  const saveGrade = (newGrade: Omit<Grade, 'timestamp'>) => {
    setState(prev => {
      // Find and replace existing grade for this student & subject if it exists
      const filteredGrades = prev.grades.filter(
        g => !(g.studentId === newGrade.studentId && g.subject === newGrade.subject)
      );
      return {
        ...prev,
        grades: [...filteredGrades, { ...newGrade, timestamp: Date.now() }],
      };
    });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard state={state} onUpdateExaminer={updateExaminer} />;
      case 'scoring':
        return <ScoringSystem state={state} onSaveGrade={saveGrade} />;
      case 'students':
        return (
          <StudentManager 
            students={state.students} 
            onAdd={addStudent} 
            onDelete={deleteStudent} 
          />
        );
      case 'results':
        return <ResultsView state={state} />;
      default:
        return <Dashboard state={state} onUpdateExaminer={updateExaminer} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
