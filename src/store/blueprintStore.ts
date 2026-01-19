import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import type { Blueprint, Field } from '../types';

interface BlueprintState {
  blueprints: Blueprint[];
  addBlueprint: (name: string, description: string) => Blueprint;
  updateBlueprint: (id: string, updates: Partial<Blueprint>) => void;
  deleteBlueprint: (id: string) => void;
  addField: (blueprintId: string, field: Omit<Field, 'id'>) => void;
  updateField: (blueprintId: string, fieldId: string, updates: Partial<Field>) => void;
  removeField: (blueprintId: string, fieldId: string) => void;
  getBlueprint: (id: string) => Blueprint | undefined;
}

export const useBlueprintStore = create<BlueprintState>()(
  persist(
    (set, get) => ({
      blueprints: [],

      addBlueprint: (name: string, description: string) => {
        const now = new Date().toISOString();
        const blueprint: Blueprint = {
          id: uuidv4(),
          name,
          description,
          fields: [],
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({
          blueprints: [...state.blueprints, blueprint],
        }));
        return blueprint;
      },

      updateBlueprint: (id: string, updates: Partial<Blueprint>) => {
        set((state) => ({
          blueprints: state.blueprints.map((bp) =>
            bp.id === id
              ? { ...bp, ...updates, updatedAt: new Date().toISOString() }
              : bp
          ),
        }));
      },

      deleteBlueprint: (id: string) => {
        set((state) => ({
          blueprints: state.blueprints.filter((bp) => bp.id !== id),
        }));
      },

      addField: (blueprintId: string, field: Omit<Field, 'id'>) => {
        const newField: Field = { ...field, id: uuidv4() };
        set((state) => ({
          blueprints: state.blueprints.map((bp) =>
            bp.id === blueprintId
              ? {
                  ...bp,
                  fields: [...bp.fields, newField],
                  updatedAt: new Date().toISOString(),
                }
              : bp
          ),
        }));
      },

      updateField: (blueprintId: string, fieldId: string, updates: Partial<Field>) => {
        set((state) => ({
          blueprints: state.blueprints.map((bp) =>
            bp.id === blueprintId
              ? {
                  ...bp,
                  fields: bp.fields.map((f) =>
                    f.id === fieldId ? { ...f, ...updates } : f
                  ),
                  updatedAt: new Date().toISOString(),
                }
              : bp
          ),
        }));
      },

      removeField: (blueprintId: string, fieldId: string) => {
        set((state) => ({
          blueprints: state.blueprints.map((bp) =>
            bp.id === blueprintId
              ? {
                  ...bp,
                  fields: bp.fields.filter((f) => f.id !== fieldId),
                  updatedAt: new Date().toISOString(),
                }
              : bp
          ),
        }));
      },

      getBlueprint: (id: string) => {
        return get().blueprints.find((bp) => bp.id === id);
      },
    }),
    {
      name: 'blueprint-storage',
    }
  )
);

