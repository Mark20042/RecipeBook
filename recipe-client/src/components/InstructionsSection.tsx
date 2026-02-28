import React from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { ChefHat, GripVertical, Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

export interface InstructionInput {
  tempId: string;
  instruction: string;
}

interface Props {
  instructions: InstructionInput[];
  setInstructions: React.Dispatch<React.SetStateAction<InstructionInput[]>>;
}

const SortableInstructionRow = ({
  item,
  index,
  onRemove,
  onChange,
}: {
  item: InstructionInput;
  index: number;
  onRemove: () => void;
  onChange: (val: string) => void;
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.tempId });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : "auto",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex gap-2 items-start group transition-all duration-200 ${
        isDragging ? "opacity-50 scale-95" : "opacity-100"
      }`}
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        className="mt-3 text-gray-300 hover:text-orange-500 cursor-grab active:cursor-grabbing transition-colors"
      >
        <GripVertical className="w-5 h-5" />
      </button>

      <div className="mt-2.5 flex items-center justify-center w-6 h-6 rounded-full bg-orange-100 text-orange-600 text-xs font-bold shrink-0">
        {index + 1}
      </div>

      <textarea
        placeholder={`Step ${index + 1}...`}
        rows={2}
        className="flex-1 px-3 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-orange-200 focus:ring-2 focus:ring-orange-50/50 outline-hidden transition-all resize-none text-sm leading-relaxed"
        value={item.instruction}
        onChange={(e) => onChange(e.target.value)}
      />

      <button
        type="button"
        onClick={onRemove}
        className="mt-1 p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
      >
        <Trash2 className="w-5 h-5" />
      </button>
    </div>
  );
};

export const InstructionsSection: React.FC<Props> = ({
  instructions,
  setInstructions,
}) => {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const addInstruction = () => {
    setInstructions([
      ...instructions,
      { tempId: crypto.randomUUID(), instruction: "" },
    ]);
  };

  const updateInstruction = (index: number, value: string) => {
    const newItems = [...instructions];
    newItems[index].instruction = value;
    setInstructions(newItems);
  };

  const removeInstruction = (index: number) => {
    if (instructions.length > 1) {
      setInstructions(instructions.filter((_, i) => i !== index));
    } else {
      toast.error("You need at least one step!");
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setInstructions((items) => {
        const oldIndex = items.findIndex((i) => i.tempId === active.id);
        const newIndex = items.findIndex((i) => i.tempId === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  return (
    <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm flex flex-col h-full">
      <div className="flex items-center justify-between pb-4 border-b border-gray-50 mb-4">
        <h2 className="text-lg font-bold text-gray-800 flex items-center gap-3">
          <div className="bg-orange-100 p-2 rounded-xl text-orange-600">
            <ChefHat className="w-5 h-5" />
          </div>
          Instructions
        </h2>
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider bg-gray-50 px-2 py-1 rounded-md">
          Drag to Sort
        </span>
      </div>

      <div className="flex-1 space-y-3">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={instructions.map((i) => i.tempId)}
            strategy={verticalListSortingStrategy}
          >
            {instructions.map((inst, index) => (
              <SortableInstructionRow
                key={inst.tempId}
                item={inst}
                index={index}
                onRemove={() => removeInstruction(index)}
                onChange={(val) => updateInstruction(index, val)}
              />
            ))}
          </SortableContext>
        </DndContext>
      </div>

      <button
        type="button"
        onClick={addInstruction}
        className="mt-6 w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-gray-400 font-bold hover:border-orange-300 hover:text-orange-600 hover:bg-orange-50 transition-all flex items-center justify-center gap-2"
      >
        <Plus className="w-4 h-4" /> Add Step
      </button>
    </div>
  );
};
