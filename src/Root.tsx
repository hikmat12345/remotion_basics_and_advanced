import "./index.css";
import { Composition, Folder, Still } from "remotion";
import { HelloWorld, myCompSchema } from "./HelloWorld";
import { Logo, myCompSchema2 } from "./HelloWorld/Logo";
import RemotionAnimation from "./Animation/remotion-animation";
import Sequenses from "./Sequences/Sequenses";
import SeriesSequnc from "./Series/Series";
import LoopComponent from "./LoopComponent/LoopComponent";
import VideoComponent from "./Video/VideoComponent";
import TestImage from "./TestImage/TestImage";

// Each <Composition> is an entry in the sidebar!

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="React">
        <Composition
          // You can take the "id" to render a video:
          // npx remotion render HelloWorld
          id="HelloWorld"
          component={HelloWorld}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          // You can override these props for each render:
          // https://www.remotion.dev/docs/parametrized-rendering
          schema={myCompSchema}
          defaultProps={{
            titleText: "welcome to next js ad",
            titleColor: "#000000",
            logoColor1: "#91EAE4",
            logoColor2: "#86A999",
          }}
        />
      </Folder>
      <Composition
        id="OnlyLogo"
        component={Logo}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        schema={myCompSchema2}
        defaultProps={{
          logoColor1: "#91dAE2" as const,
          logoColor2: "#86A8E7" as const,
        }}
      />
      <Composition
        id="CallItInThere"
        component={RemotionAnimation}
        durationInFrames={180} // 6 seconds at 30fps
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          title: "Call It In There",
          subtitle: "Get It Done",
          tagline: "Fast • Reliable • Quality Service"
        }}
      />
      <Composition
        id="Sequenses"
        component={Sequenses}
        durationInFrames={100}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Series"
        component={SeriesSequnc}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Loop"
        component={LoopComponent}
        durationInFrames={80}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Video"
        component={TestImage}
        durationInFrames={200}
        fps={30}
        width={1920}
        height={1080}
      />
      <Still
        id="Image"
        component={TestImage}
        width={1920}
        height={1080}
      />
    </>
  );
};
