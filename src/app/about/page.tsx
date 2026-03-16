import React from "react";
import PageTransition from "../animations/PageTransition";

const About = () => {
  return (
    <PageTransition>
      <div className="h-full w-full flex justify-center items-center border-2">
        {/* <PositionAndMovement /> */}
        {/* <InteractiveButtons /> */}
        {/* <FeatureList /> */}
        {/* <DraggableCard /> */}
        {/* <DismissibleAlert /> */}
        {/* <StepSwitcher /> */}
        {/* <CollapsibleList /> */}
        {/* <LiveBadge /> */}
        <h2>About</h2>
        <p>Welcome! Switch page to see transition</p>
      </div>
    </PageTransition>
  );
};

export default About;
