import Image from "next/image";
import PositionAndMovement from "./animations/PositionAndMovement";
import InteractiveButtons from "./animations/InteractiveButtons";
import FeatureList from "./animations/VariantsandStaggered";
import DraggableCard from "./animations/DraggableCard";
import DismissibleAlert, { StepSwitcher } from "./animations/AnimatePresence";
import { CollapsibleList } from "./animations/CollapsibleList";
import { LiveBadge } from "./animations/InfiniteandRepeatingAnimations";
import Link from "next/link";
import PageTransition from "./animations/PageTransition";

export default function Home() {
  return (
    <PageTransition>
      <div className="w-screen h-screen flex justify-center items-center">
        {/* <PositionAndMovement /> */}
        {/* <InteractiveButtons /> */}
        {/* <FeatureList /> */}
        {/* <DraggableCard /> */}
        {/* <DismissibleAlert /> */}
        {/* <StepSwitcher /> */}
        {/* <CollapsibleList /> */}
        {/* <LiveBadge /> */}
        Home. is where the heart is not.
      </div>
    </PageTransition>
  );
}
