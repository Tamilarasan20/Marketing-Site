import React from "react";
import { Composition } from "remotion";
import { DURATION_S, FPS, H, W } from "./kit";
import { SamLoop, ClaraLoop, LoraLoop, SophieLoop } from "./scenes";
import { HOME_DEMO_SECONDS, HomeDemo } from "./home-demo";
import { SECONDS } from "./lora-kit";
import { LORA_VIDEOS } from "./lora-scenes";
import { MARKET_VIDEOS } from "./market-scenes";
import { SHOP_VIDEOS } from "./shop-scenes";
import { VIA_VIDEOS } from "./via-scenes";

const LOOPS = { lora: LoraLoop, sam: SamLoop, sophie: SophieLoop, clara: ClaraLoop };

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="home" component={HomeDemo} durationInFrames={HOME_DEMO_SECONDS * FPS} fps={FPS} width={W} height={H} />
    {Object.entries(LOOPS).map(([id, component]) => (
      <Composition key={id} id={id} component={component} durationInFrames={DURATION_S * FPS} fps={FPS} width={W} height={H} />
    ))}
    {Object.entries({ ...LORA_VIDEOS, ...MARKET_VIDEOS, ...VIA_VIDEOS, ...SHOP_VIDEOS }).map(([id, { component, w, h }]) => (
      <Composition key={id} id={id} component={component} durationInFrames={SECONDS * FPS} fps={FPS} width={w} height={h} />
    ))}
  </>
);
