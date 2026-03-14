import {create} from "zustand/react";

type ProgramStoreType = {
    availablePrograms: {id: number, name: string}[],
    selectedProgram: {id: number, name: string} | null,
    setSelectedProgram: (id: number, name: string) => void,
    setAvailablePrograms: (programs: {id: number, name: string}[]) => void,
};

export const useSelectedProgram = create<ProgramStoreType>((set => ({
    availablePrograms: [],
    // Temporary hardcoded data until we fetch from API
    selectedProgram: {id: -1, name: ""},
    setSelectedProgram: (id: number, name: string) => set({selectedProgram: {id: id, name: name}}),
    setAvailablePrograms: (programs: {id: number, name: string}[]) => set({availablePrograms: programs}),
})));