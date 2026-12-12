import { useEffect } from "react";
import HomeV4, { type SitePageContent } from "../components/site/HomeV4";
import { LORA_DEFINITION, LORA_FAQ, LORA_H1, LORA_LEAD, LORA_TITLE } from "../data/loraContent";

const CONTENT: SitePageContent = {
  id: "lora",
  lora: true,
  avatar: "/lora-144.webp",
  kicker: "Lora, by Loraloop",
  h1: LORA_H1,
  lead: LORA_LEAD,
  tiles: { kicker: "What Lora does", lead: "One AI marketer for every channel.", rest: "Her specialists work from the same brand knowledge, so everything reads like one team." },
  definition: LORA_DEFINITION,
  faq: LORA_FAQ,
  cta: { lead: "Give Lora her first job.", rest: "Nothing goes live until you approve it." },
};

export default function Lora() {
  useEffect(() => {
    document.title = `${LORA_TITLE} | Loraloop`;
  }, []);
  return <HomeV4 content={CONTENT} />;
}
