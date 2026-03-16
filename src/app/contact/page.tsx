import React from "react";
import PageTransition from "../animations/PageTransition";

const Contact = () => {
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
        <h2>Contact</h2>
        <p>Welcome! Switch page to see transition</p>
      </div>
    </PageTransition>
  );
};

export default Contact;
