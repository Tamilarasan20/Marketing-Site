import { useEffect } from "react";
import HomeV4, { type SitePageContent } from "../components/site/HomeV4";
import { LORA_FAQ, LORA_H1, LORA_LEAD, LORA_TITLE } from "../data/loraContent";
import { translate } from "../../i18n/site/text";

const CONTENT: SitePageContent = {
  id: "lora",
  lora: true,
  avatar: "/mascots/lora.webp",
  kicker: "Lora, by Loraloop",
  h1: LORA_H1,
  lead: LORA_LEAD,
  tiles: { kicker: "What Lora does", lead: "One AI marketer for every channel.", rest: "She knows your brand, so everything she makes sounds like you." },
  faq: LORA_FAQ,
  cta: { lead: "Give Lora her first job.", rest: "She works with AI agents to get it all done." },
};

export default function Lora() {
  useEffect(() => {
    document.title = `${translate(LORA_TITLE)} | Loraloop`;
  }, []);
  return <HomeV4 content={CONTENT} />;
}
