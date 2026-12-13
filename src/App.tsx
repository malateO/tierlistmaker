import { useState } from "react";
import { DragDropProvider, useDroppable } from "@dnd-kit/react";
import { useSortable } from "@dnd-kit/react/sortable";
import { move } from "@dnd-kit/helpers";

type TierId = "S" | "A" | "B" | "C" | "D";
type ContainerId = TierId | "pool";

type TierConfig = {
  id: TierId;
  label: string;
  color: string;
};

type CardItem = {
  id: string;
  src: string;
};

type ContainersState = Record<ContainerId, CardItem[]>;

const TIERS: TierConfig[] = [
  { id: "S", label: "S", color: "bg-[#ff7f7f] text-black" },
  { id: "A", label: "A", color: "bg-[#ffbf7f] text-black" },
  { id: "B", label: "B", color: "bg-[#ffdf7f] text-black" },
  { id: "C", label: "C", color: "bg-[#ffff7f] text-black" },
  { id: "D", label: "D", color: "bg-[#bfff7f] text-black" },
];

const initialContainers: ContainersState = {
  S: [],
  A: [],
  B: [],
  C: [],
  D: [],
  pool: [
    { id: "baby-dragon", src: "BabyDragonCard.png" },
    { id: "barbarians", src: "BarbariansCard.png" },
    { id: "bomber", src: "BomberCard.png" },
    { id: "dark-prince", src: "DarkPrinceCard.png" },
    { id: "electro-dragon", src: "ElectroDragonCard.png" },
    { id: "elixir-golem", src: "ElixirGolemCard.png" },
    { id: "fireball", src: "FireballCard.png" },
    { id: "giant", src: "GiantCard.png" },
    { id: "giant-skeleton", src: "GiantSkeletonCard.png" },
    { id: "golem", src: "GolemCard.png" },
    { id: "guards", src: "GuardsCard.png" },
    { id: "hog-rider", src: "HogRiderCard.png" },
    { id: "knight", src: "KnightCard.png" },
    { id: "mega-knight", src: "MegaKnight.png" },
    { id: "miner", src: "MinerCard.png" },
    { id: "pekka", src: "PEKKACard.png" },
    { id: "raging-prince", src: "RagingPrinceCard.png" },
    { id: "rocket", src: "RocketCard.png" },
    { id: "royal-giant", src: "RoyalGiantCard.png" },
    { id: "skeletons", src: "SkeletonsCard.png" },
    { id: "spear-goblins", src: "SpearGoblinsCard.png" },
    { id: "tower-princess", src: "TowerPrincessCard.png" },
    { id: "wizard", src: "WizardCard.png" },
  ],
};

export default function App() {
  const [items, setItems] = useState<ContainersState>(initialContainers);

  const handleReset = () => {
    setItems(initialContainers);
  };

  return (
    <div className="h-screen w-full overflow-hidden bg-[#1a1a1a] text-white flex flex-col p-4 gap-3">
      <div className="w-full flex items-center justify-between shrink-0">
        <h1 className="text-lg font-bold tracking-wide">
          Clash Royale Tier List
        </h1>
        <button
          type="button"
          onClick={handleReset}
          className="px-3 py-1 rounded bg-[#333] hover:bg-[#444] border border-white/20 text-xs cursor-pointer transition-colors"
        >
          Reset
        </button>
      </div>

      <DragDropProvider
        onDragOver={(event) => {
          setItems((current) => move(current, event));
        }}
        onDragEnd={(event) => {
          if (event.canceled) return;
          setItems((current) => move(current, event));
        }}
      >
        {/* Tier Rows */}
        <div className="w-full flex-1 min-h-0 flex flex-col border border-black">
          {TIERS.map((tier) => (
            <TierRow key={tier.id} tier={tier} cards={items[tier.id]} />
          ))}
        </div>

        {/* Unranked Card Pool */}
        <PoolRow cards={items.pool} />
      </DragDropProvider>
    </div>
  );
}

function TierRow({ tier, cards }: { tier: TierConfig; cards: CardItem[] }) {
  const { ref, isDropTarget } = useDroppable({
    id: tier.id,
  });

  return (
    <div className="flex flex-1 min-h-16 border-b border-black last:border-b-0 bg-[#2b2b2b]">
      <div
        className={`w-16 shrink-0 flex items-center justify-center font-bold text-xl border-r border-black select-none ${tier.color}`}
      >
        {tier.label}
      </div>

      <div
        ref={ref}
        className={`flex-1 flex flex-wrap items-center gap-1.5 p-1.5 overflow-y-auto transition-colors ${
          isDropTarget ? "bg-white/15" : ""
        }`}
      >
        {cards.map((card, index) => (
          <SortableCard
            key={card.id}
            card={card}
            index={index}
            group={tier.id}
          />
        ))}
      </div>
    </div>
  );
}

function PoolRow({ cards }: { cards: CardItem[] }) {
  const { ref, isDropTarget } = useDroppable({
    id: "pool",
  });

  return (
    <div
      ref={ref}
      className={`w-full shrink-0 bg-[#262626] border border-white/15 rounded p-2 min-h-20 max-h-36 overflow-y-auto flex flex-wrap items-center gap-1.5 transition-colors ${
        isDropTarget ? "bg-white/10" : ""
      }`}
    >
      {cards.map((card, index) => (
        <SortableCard key={card.id} card={card} index={index} group="pool" />
      ))}
    </div>
  );
}

function SortableCard({
  card,
  index,
  group,
}: {
  card: CardItem;
  index: number;
  group: ContainerId;
}) {
  const { ref, isDragging } = useSortable({
    id: card.id,
    index,
    group,
  });

  return (
    <button
      type="button"
      ref={ref}
      className={`cursor-grab active:cursor-grabbing transition-opacity ${
        isDragging ? "opacity-50" : "opacity-100"
      }`}
    >
      <img
        src={`./src/assets/${card.src}`}
        className="block h-14 aspect-[0.833] object-cover rounded"
        alt={card.id}
      />
    </button>
  );
}
