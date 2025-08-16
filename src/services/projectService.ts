import { supabase } from '../utils/supabase';
import type { Project, Pin } from '../types';

// Convert database project to app project
const mapDbProjectToProject = (dbProject: any, pins: Pin[] = []): Project => {
  return {
    id: dbProject.id,
    name: dbProject.name,
    imageUrl: dbProject.image_url,
    pins: pins,
    createdAt: dbProject.created_at,
  };
};

// Convert database pin to app pin
const mapDbPinToPin = (dbPin: any): Pin => {
  return {
    id: dbPin.id,
    x: dbPin.x,
    y: dbPin.y,
    color: dbPin.color,
    comment: dbPin.comment,
    referenceImage: dbPin.reference_image || undefined,
  };
};

// Get all projects for the current user
export const fetchProjects = async (): Promise<Project[]> => {
  const { data: session } = await supabase.auth.getSession();
  if (!session.session) return [];

  const { data: projectsData, error: projectsError } = await supabase
    .from('projects')
    .select('*')
    .eq('user_id', session.session.user.id)
    .order('created_at', { ascending: false });

  if (projectsError) {
    console.error('Error fetching projects:', projectsError);
    return [];
  }

  // Get all pins for these projects
  const { data: pinsData, error: pinsError } = await supabase
    .from('pins')
    .select('*')
    .in('project_id', projectsData.map(p => p.id));

  if (pinsError) {
    console.error('Error fetching pins:', pinsError);
    return projectsData.map(p => mapDbProjectToProject(p));
  }

  // Group pins by project
  const pinsByProject: Record<string, Pin[]> = {};
  pinsData.forEach(pin => {
    if (!pinsByProject[pin.project_id]) {
      pinsByProject[pin.project_id] = [];
    }
    pinsByProject[pin.project_id].push(mapDbPinToPin(pin));
  });

  // Map projects with their pins
  return projectsData.map(project => 
    mapDbProjectToProject(project, pinsByProject[project.id] || [])
  );
};

// Create a new project
export const createProject = async (project: Omit<Project, 'id' | 'createdAt'>): Promise<Project | null> => {
  const { data: session } = await supabase.auth.getSession();
  if (!session.session) return null;

  const { data, error } = await supabase
    .from('projects')
    .insert({
      name: project.name,
      image_url: project.imageUrl,
      user_id: session.session.user.id,
    })
    .select()
    .single();

  if (error) {
    console.error('Error creating project:', error);
    return null;
  }

  return mapDbProjectToProject(data);
};

// Add a pin to a project
export const addPin = async (projectId: string, pin: Omit<Pin, 'id'>): Promise<Pin | null> => {
  const { data, error } = await supabase
    .from('pins')
    .insert({
      project_id: projectId,
      x: pin.x,
      y: pin.y,
      color: pin.color,
      comment: pin.comment,
      reference_image: pin.referenceImage || null,
    })
    .select()
    .single();

  if (error) {
    console.error('Error adding pin:', error);
    return null;
  }

  return mapDbPinToPin(data);
};

// Update a pin
export const updatePin = async (projectId: string, pin: Pin): Promise<Pin | null> => {
  const { data, error } = await supabase
    .from('pins')
    .update({
      x: pin.x,
      y: pin.y,
      color: pin.color,
      comment: pin.comment,
      reference_image: pin.referenceImage || null,
    })
    .eq('id', pin.id)
    .eq('project_id', projectId)
    .select()
    .single();

  if (error) {
    console.error('Error updating pin:', error);
    return null;
  }

  return mapDbPinToPin(data);
};

// Delete a pin
export const deletePin = async (projectId: string, pinId: string): Promise<boolean> => {
  const { error } = await supabase
    .from('pins')
    .delete()
    .eq('id', pinId)
    .eq('project_id', projectId);

  if (error) {
    console.error('Error deleting pin:', error);
    return false;
  }

  return true;
};

// Get a single project with its pins
export const fetchProject = async (projectId: string): Promise<Project | null> => {
  const { data: projectData, error: projectError } = await supabase
    .from('projects')
    .select('*')
    .eq('id', projectId)
    .single();

  if (projectError) {
    console.error('Error fetching project:', projectError);
    return null;
  }

  const { data: pinsData, error: pinsError } = await supabase
    .from('pins')
    .select('*')
    .eq('project_id', projectId);

  if (pinsError) {
    console.error('Error fetching pins:', pinsError);
    return mapDbProjectToProject(projectData);
  }

  const pins = pinsData.map(mapDbPinToPin);
  return mapDbProjectToProject(projectData, pins);
};
