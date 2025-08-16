import { create } from 'zustand';
import type { Project, Pin } from '../types';

interface PinteractState {
  projects: Project[];
  currentProject: Project | null;
  isCreateModalOpen: boolean;
  
  // Project actions
  setProjects: (projects: Project[]) => void;
  addProject: (project: Project) => void;
  setCurrentProject: (projectId: string | null) => void;
  
  // Modal actions
  openCreateModal: () => void;
  closeCreateModal: () => void;
  
  // Pin actions
  addPin: (projectId: string, pin: Pin) => void;
  updatePin: (projectId: string, pin: Pin) => void;
  deletePin: (projectId: string, pinId: string) => void;
  updatePinColor: (projectId: string, pinId: string, color: string) => void;
  updatePinComment: (projectId: string, pinId: string, comment: string) => void;
}

const useStore = create<PinteractState>((set) => ({
  projects: [],
  currentProject: null,
  isCreateModalOpen: false,
  
  // Project actions
  setProjects: (projects) => set({ projects }),
  addProject: (project) => set((state) => ({ 
    projects: [...state.projects, project],
    currentProject: project
  })),
  setCurrentProject: (projectId) => set((state) => ({
    currentProject: projectId ? state.projects.find(p => p.id === projectId) || null : null
  })),
  
  // Modal actions
  openCreateModal: () => set({ isCreateModalOpen: true }),
  closeCreateModal: () => set({ isCreateModalOpen: false }),
  
  // Pin actions
  addPin: (projectId, pin) => set((state) => ({
    projects: state.projects.map(project => 
      project.id === projectId 
        ? { ...project, pins: [...project.pins, pin] } 
        : project
    ),
    currentProject: state.currentProject?.id === projectId 
      ? { ...state.currentProject, pins: [...state.currentProject.pins, pin] } 
      : state.currentProject
  })),
  
  updatePin: (projectId, updatedPin) => set((state) => ({
    projects: state.projects.map(project => 
      project.id === projectId 
        ? { 
            ...project, 
            pins: project.pins.map(pin => pin.id === updatedPin.id ? updatedPin : pin) 
          } 
        : project
    ),
    currentProject: state.currentProject?.id === projectId 
      ? { 
          ...state.currentProject, 
          pins: state.currentProject.pins.map(pin => pin.id === updatedPin.id ? updatedPin : pin) 
        } 
      : state.currentProject
  })),
  
  deletePin: (projectId, pinId) => set((state) => ({
    projects: state.projects.map(project => 
      project.id === projectId 
        ? { ...project, pins: project.pins.filter(pin => pin.id !== pinId) } 
        : project
    ),
    currentProject: state.currentProject?.id === projectId 
      ? { ...state.currentProject, pins: state.currentProject.pins.filter(pin => pin.id !== pinId) } 
      : state.currentProject
  })),
  
  updatePinColor: (projectId, pinId, color) => set((state) => ({
    projects: state.projects.map(project => 
      project.id === projectId 
        ? { 
            ...project, 
            pins: project.pins.map(pin => pin.id === pinId ? { ...pin, color } : pin) 
          } 
        : project
    ),
    currentProject: state.currentProject?.id === projectId 
      ? { 
          ...state.currentProject, 
          pins: state.currentProject.pins.map(pin => pin.id === pinId ? { ...pin, color } : pin) 
        } 
      : state.currentProject
  })),
  
  updatePinComment: (projectId, pinId, comment) => set((state) => ({
    projects: state.projects.map(project => 
      project.id === projectId 
        ? { 
            ...project, 
            pins: project.pins.map(pin => pin.id === pinId ? { ...pin, comment } : pin) 
          } 
        : project
    ),
    currentProject: state.currentProject?.id === projectId 
      ? { 
          ...state.currentProject, 
          pins: state.currentProject.pins.map(pin => pin.id === pinId ? { ...pin, comment } : pin) 
        } 
      : state.currentProject
  })),
}));

export default useStore;
