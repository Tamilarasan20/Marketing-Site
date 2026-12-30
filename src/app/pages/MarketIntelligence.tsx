import { useEffect } from "react";
import { MarketConnect } from "../components/site/MarketConnect";
import { MarketData } from "../components/site/MarketData";
import { MarketHero } from "../components/site/MarketHero";
import { MarketPrice } from "../components/site/MarketPrice";
import { MarketUses } from "../components/site/MarketUses";
import { MarketVia } from "../components/site/MarketVia";
import { FaqSection } from "../components/site/sections";
import { MARKET_FAQ } from "../data/marketData";
import { translate } from "../../i18n/site/text";

export default function MarketIntelligence() {
  useEffect(() => {
    document.title = `${translate("Market Intelligence for your own AI")} | Loraloop`;
  }, []);
  return (
    <div className="lx lx-green">
      <MarketHero />
      <MarketData />
      <MarketUses />
      <MarketPrice />
      <MarketVia />
      <FaqSection items={MARKET_FAQ} />
      <MarketConnect />
    </div>
  );
}
