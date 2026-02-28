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
import { GripVertical, Plus, Trash2, Utensils } from "lucide-react";
import toast from "react-hot-toast";

export interface IngredientInput {
  tempId: string;
  ingredient: string;
  quantity: string;
  unit: string;
}

interface Props {
  ingredients: IngredientInput[];
  setIngredients: React.Dispatch<React.SetStateAction<IngredientInput[]>>;
}

const SortableIngredientRow = ({
  item,
  onRemove,
  onChange,
}: {
  item: IngredientInput;
  onRemove: () => void;
  onChange: (field: keyof IngredientInput, val: string) => void;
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

      <div className="grid grid-cols-12 gap-2 flex-1">
        <input
          placeholder="Qty"
          className="col-span-3 lg:col-span-2 px-3 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-orange-200 focus:ring-2 focus:ring-orange-50/50 outline-hidden transition-all text-sm"
          value={item.quantity}
          onChange={(e) => onChange("quantity", e.target.value)}
        />
        <input
          placeholder="Unit"
          className="col-span-3 lg:col-span-3 px-3 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-orange-200 focus:ring-2 focus:ring-orange-50/50 outline-hidden transition-all text-sm"
          value={item.unit}
          onChange={(e) => onChange("unit", e.target.value)}
        />
        <input
          placeholder="Ingredient Name"
          className="col-span-6 lg:col-span-7 px-3 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-orange-200 focus:ring-2 focus:ring-orange-50/50 outline-hidden transition-all text-sm font-medium"
          value={item.ingredient}
          onChange={(e) => onChange("ingredient", e.target.value)}
        />
      </div>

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

export const IngredientsSection: React.FC<Props> = ({
  ingredients,
  setIngredients,
}) => {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const addIngredient = () => {
    setIngredients([
      ...ingredients,
      { tempId: crypto.randomUUID(), ingredient: "", quantity: "", unit: "" },
    ]);
  };

  const updateIngredient = (
    index: number,
    field: keyof IngredientInput,
    value: string
  ) => {
    const newItems = [...ingredients];
    newItems[index][field] = value;
    setIngredients(newItems);
  };

  const removeIngredient = (index: number) => {
    if (ingredients.length > 1) {
      setIngredients(ingredients.filter((_, i) => i !== index));
    } else {
      toast.error("You need at least one ingredient!");
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setIngredients((items) => {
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
          <div className="bg-green-100 p-2 rounded-xl text-green-600">
            <Utensils className="w-5 h-5" />
          </div>
          Ingredients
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
            items={ingredients.map((i) => i.tempId)}
            strategy={verticalListSortingStrategy}
          >
            {ingredients.map((ing, index) => (
              <SortableIngredientRow
                key={ing.tempId}
                item={ing}
                onRemove={() => removeIngredient(index)}
                onChange={(field, val) => updateIngredient(index, field, val)}
              />
            ))}
          </SortableContext>
        </DndContext>
      </div>

      <button
        type="button"
        onClick={addIngredient}
        className="mt-6 w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-gray-400 font-bold hover:border-green-300 hover:text-green-600 hover:bg-green-50 transition-all flex items-center justify-center gap-2"
      >
        <Plus className="w-4 h-4" /> Add Ingredient
      </button>
    </div>
  );
};
