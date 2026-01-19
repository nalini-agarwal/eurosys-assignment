import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import type { Contract, ContractStatus, Blueprint, Field } from '../types';
import { STATUS_TRANSITIONS } from '../types';

interface ContractState {
  contracts: Contract[];
  createContract: (name: string, blueprint: Blueprint) => Contract;
  updateContract: (id: string, updates: Partial<Contract>) => void;
  deleteContract: (id: string) => void;
  updateFieldValue: (contractId: string, fieldId: string, value: string | boolean) => void;
  transitionStatus: (id: string, newStatus: ContractStatus) => boolean;
  canTransition: (currentStatus: ContractStatus, newStatus: ContractStatus) => boolean;
  getContract: (id: string) => Contract | undefined;
  getContractsByStatus: (statuses: ContractStatus[]) => Contract[];
}

export const useContractStore = create<ContractState>()(
  persist(
    (set, get) => ({
      contracts: [],

      createContract: (name: string, blueprint: Blueprint) => {
        const now = new Date().toISOString();
        const fields: Field[] = blueprint.fields.map((f) => ({
          ...f,
          id: uuidv4(),
          value: f.type === 'checkbox' ? false : '',
        }));

        const contract: Contract = {
          id: uuidv4(),
          name,
          blueprintId: blueprint.id,
          blueprintName: blueprint.name,
          fields,
          status: 'created',
          createdAt: now,
          updatedAt: now,
        };

        set((state) => ({
          contracts: [...state.contracts, contract],
        }));

        return contract;
      },

      updateContract: (id: string, updates: Partial<Contract>) => {
        set((state) => ({
          contracts: state.contracts.map((c) =>
            c.id === id
              ? { ...c, ...updates, updatedAt: new Date().toISOString() }
              : c
          ),
        }));
      },

      deleteContract: (id: string) => {
        set((state) => ({
          contracts: state.contracts.filter((c) => c.id !== id),
        }));
      },

      updateFieldValue: (contractId: string, fieldId: string, value: string | boolean) => {
        const contract = get().getContract(contractId);
        if (!contract || contract.status === 'locked' || contract.status === 'revoked') {
          return;
        }

        set((state) => ({
          contracts: state.contracts.map((c) =>
            c.id === contractId
              ? {
                  ...c,
                  fields: c.fields.map((f) =>
                    f.id === fieldId ? { ...f, value } : f
                  ),
                  updatedAt: new Date().toISOString(),
                }
              : c
          ),
        }));
      },

      canTransition: (currentStatus: ContractStatus, newStatus: ContractStatus) => {
        return STATUS_TRANSITIONS[currentStatus].includes(newStatus);
      },

      transitionStatus: (id: string, newStatus: ContractStatus) => {
        const contract = get().getContract(id);
        if (!contract) return false;

        if (!get().canTransition(contract.status, newStatus)) {
          return false;
        }

        set((state) => ({
          contracts: state.contracts.map((c) =>
            c.id === id
              ? { ...c, status: newStatus, updatedAt: new Date().toISOString() }
              : c
          ),
        }));

        return true;
      },

      getContract: (id: string) => {
        return get().contracts.find((c) => c.id === id);
      },

      getContractsByStatus: (statuses: ContractStatus[]) => {
        return get().contracts.filter((c) => statuses.includes(c.status));
      },
    }),
    {
      name: 'contract-storage',
    }
  )
);

