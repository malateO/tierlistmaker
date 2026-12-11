import { useState } from "react";
import {
  useDraggable,
  DragDropProvider,
  useDroppable,
  type DragEndEvent,
} from "@dnd-kit/react";

type Draggable = {
  id: string;
  src: string;
  dz?: string;
};

const defaultDraggables: Draggable[] = [
  { id: crypto.randomUUID(), src: "BabyDragonCard.png", dz: undefined },
  { id: crypto.randomUUID(), src: "BarbariansCard.png", dz: undefined },
  { id: crypto.randomUUID(), src: "BomberCard.png", dz: undefined },
  { id: crypto.randomUUID(), src: "DarkPrinceCard.png", dz: undefined },
  { id: crypto.randomUUID(), src: "ElectroDragonCard.png", dz: undefined },
  { id: crypto.randomUUID(), src: "ElixirGolemCard.png", dz: undefined },
  { id: crypto.randomUUID(), src: "FireballCard.png", dz: undefined },
  { id: crypto.randomUUID(), src: "GiantCard.png", dz: undefined },
  { id: crypto.randomUUID(), src: "GiantSkeletonCard.png", dz: undefined },
  { id: crypto.randomUUID(), src: "GolemCard.png", dz: undefined },
  { id: crypto.randomUUID(), src: "GuardsCard.png", dz: undefined },
  { id: crypto.randomUUID(), src: "HogRiderCard.png", dz: undefined },
  { id: crypto.randomUUID(), src: "KnightCard.png", dz: undefined },
  { id: crypto.randomUUID(), src: "MegaKnight.png", dz: undefined },
  { id: crypto.randomUUID(), src: "MinerCard.png", dz: undefined },
  { id: crypto.randomUUID(), src: "PEKKACard.png", dz: undefined },
  { id: crypto.randomUUID(), src: "RagingPrinceCard.png", dz: undefined },
  { id: crypto.randomUUID(), src: "RocketCard.png", dz: undefined },
  { id: crypto.randomUUID(), src: "RoyalGiantCard.png", dz: undefined },
  { id: crypto.randomUUID(), src: "SkeletonsCard.png", dz: undefined },
  { id: crypto.randomUUID(), src: "SpearGoblinsCard.png", dz: undefined },
  { id: crypto.randomUUID(), src: "TowerPrincessCard.png", dz: undefined },
  { id: crypto.randomUUID(), src: "WizardCard.png", dz: undefined },
];

export default function App() {
  const [draggables, setDraggables] = useState<Draggable[]>(defaultDraggables);

  const handleDragEnd = (e: DragEndEvent) => {
    if (e.canceled) return;

    const dropZoneId = e.operation.target?.id as string | undefined;
    const activeDraggableId = e.operation.source?.id as string | undefined;

    if (!activeDraggableId || !dropZoneId) return;

    setDraggables((prev) =>
      prev.map((draggable) =>
        draggable.id !== activeDraggableId
          ? draggable
          : { ...draggable, dz: dropZoneId },
      ),
    );
  };

  return (
    <DragDropProvider onDragEnd={handleDragEnd}>
      <DropZone draggables={draggables} />
      <div className="w-screen h-screen flex flex-col gap-16 justify-center items-center">
        <div className="flex gap-2">
          {draggables
            .filter((draggable) => !draggable.dz)
            .map((draggable) => (
              <Draggable key={draggable.id} draggable={draggable} />
            ))}
        </div>
      </div>
    </DragDropProvider>
  );
}

function DropZone({ draggables }: { draggables: Draggable[] }) {
  const { ref, isDropTarget } = useDroppable({
    id: "dropZone",
  });
  const style = { backgroundColor: isDropTarget ? "green" : undefined };

  return (
    <div
      ref={ref}
      style={style}
      className="border-white bg-[#333] h-30 w-full flex gap-4"
    >
      {draggables
        .filter((draggable) => draggable.dz)
        .map((draggable) => (
          <Draggable key={draggable.id} draggable={draggable} />
        ))}
    </div>
  );
}

function Draggable({ draggable }: { draggable: Draggable }) {
  const { id, src } = draggable;
  const { ref } = useDraggable({ id });
  return (
    <button className="cursor-pointer" ref={ref}>
      <img
        src={`./src/assets/${src}`}
        className="max-h-30 aspect-[0.833] object-cover"
        alt=""
      />
    </button>
  );
}
