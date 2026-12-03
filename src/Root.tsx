import { Composition } from "remotion";
import { Episode001 } from "./episodes/Episode001";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Episode001"
        component={Episode001}
        durationInFrames={1200}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
