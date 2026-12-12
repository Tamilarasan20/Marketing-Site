import React from "react";
import { Composition } from "remotion";
import { DURATION_S, FPS, H, W } from "./kit";
import { AngieLoop, ClaraLoop, HomeLoop, LoraLoop, SophieLoop } from "./scenes";
import { SECONDS } from "./lora-kit";
import { LORA_VIDEOS } from "./lora-scenes";
import { MARKET_VIDEOS } from "./market-scenes";
import { SHOP_VIDEOS } from "./shop-scenes";
import { VIA_VIDEOS } from "./via-scenes";

const LOOPS = { home: HomeLoop, lora: LoraLoop, angie: AngieLoop, sophie: SophieLoop, clara: ClaraLoop };

export const RemotionRoot: React.FC = () => (
  <>
    {Object.entries(LOOPS).map(([id, component]) => (
      <Composition key={id} id={id} component={component} durationInFrames={DURATION_S * FPS} fps={FPS} width={W} height={H} />
    ))}
    {Object.entries({ ...LORA_VIDEOS, ...MARKET_VIDEOS, ...VIA_VIDEOS, ...SHOP_VIDEOS }).map(([id, { component, w, h }]) => (
      <Composition key={id} id={id} component={component} durationInFrames={SECONDS * FPS} fps={FPS} width={w} height={h} />
    ))}
  </>
);
