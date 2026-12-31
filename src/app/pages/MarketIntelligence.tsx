import { useEffect } from "react";
import { MarketConnect } from "../components/site/MarketConnect";
import { MarketData } from "../components/site/MarketData";
import { MarketHero } from "../components/site/MarketHero";
import { MarketPrice } from "../components/site/MarketPrice";
import { MarketUses } from "../components/site/MarketUses";
import { MarketVia } from "../components/site/MarketVia";
import { FaqSection, GuideSection, ReadNext } from "../components/site/sections";
import { Heading, Section } from "../components/site/ui";
import { MARKET_FAQ, MARKET_LINKS } from "../data/marketData";
import { translate } from "../../i18n/site/text";

export default function MarketIntelligence() {
  useEffect(() => {
    document.title = `${translate("Market Intelligence for your own AI")} | Loraloop`;
  }, []);
  return (
    <div className="lx lx-green">
      <MarketHero />
      <MarketData />
      <GuideSection path="/market-intelligence" />
      <MarketUses />
      <MarketPrice />
      <MarketVia />
      <FaqSection items={MARKET_FAQ} />
      <Section aria-labelledby="market-next">
        <Heading id="market-next" lead="Now use" rest="what you learned." />
        <ReadNext links={MARKET_LINKS} />
      </Section>
      <MarketConnect />
    </div>
  );
}
