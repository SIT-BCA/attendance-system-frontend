import {useSelectedProgram} from "@/app/lib/store/selected_program_store";

export default function ProgramSelector(){
    const programOptions = useSelectedProgram((state) => state.availablePrograms);
    const selectedProgram = useSelectedProgram((state) => state.selectedProgram);

    return <select className=" border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={(!selectedProgram || selectedProgram.id == -1) ? "" : selectedProgram.id} onChange={(e) => {
        if (e.target.value === "") {
            useSelectedProgram.getState().setSelectedProgram(null, "");
            return;
        }
        const selectedId = parseInt(e.target.value);
        const selectedName = programOptions.find(p => p.id === selectedId)?.name || "";
        useSelectedProgram.getState().setSelectedProgram(selectedId, selectedName);
    }} >
        <option value={""} disabled> Select Program </option>
    {programOptions.map((program) => <option key={program.id} value={program.id}>{program.name}</option>)}
        </select>
}