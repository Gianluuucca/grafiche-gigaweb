import { Composition } from "remotion";
import { GigaWebPromo } from "./GigaWebPromo";
import { GigaWebSpot, FINE_GIGAWEB } from "./GigaWebSpot";
import { GigaMindSpot, FINE_GIGAMIND } from "./GigaMindSpot";
import { NewsReel, FINE_NEWS } from "./news/NewsReel";
import { ARTICOLI } from "./news/articoli";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="GigaWebPromo"
        component={GigaWebPromo}
        durationInFrames={580}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GigaWebSpot"
        component={GigaWebSpot}
        durationInFrames={FINE_GIGAWEB}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GigaMindSpot"
        component={GigaMindSpot}
        durationInFrames={FINE_GIGAMIND}
        fps={30}
        width={1080}
        height={1920}
      />
      {ARTICOLI.map((a) => (
        <Composition
          key={a.id}
          id={`News-${a.id}`}
          component={NewsReel}
          durationInFrames={FINE_NEWS}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ articolo: a }}
        />
      ))}
    </>
  );
};
