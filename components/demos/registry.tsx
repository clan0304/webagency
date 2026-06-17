// Single source of truth mapping demo slugs → their self-contained demo page.
// Imported by both the live demo route (/templates/[slug]) and the lightweight
// thumbnail route (/preview/[slug]) used by the gallery's iframe previews.

import { SynapseDemo } from "@/components/demos/synapse-demo";
import { VogueDemo } from "@/components/demos/vogue-demo";
import { CanvasDemo } from "@/components/demos/canvas-demo";
import { NimbusDemo } from "@/components/demos/nimbus-demo";
import { AtelierDemo } from "@/components/demos/atelier-demo";
import { ApertureDemo } from "@/components/demos/aperture-demo";
import { SaveurDemo } from "@/components/demos/saveur-demo";
import { PulseboardDemo } from "@/components/demos/pulseboard-demo";
import { MarketDemo } from "@/components/demos/market-demo";
import { MeridianDemo } from "@/components/demos/meridian-demo";
import { EstateDemo } from "@/components/demos/estate-demo";
import { VoyageDemo } from "@/components/demos/voyage-demo";
import { PulseDemo } from "@/components/demos/pulse-demo";
import { MediqDemo } from "@/components/demos/mediq-demo";
import { ScholarDemo } from "@/components/demos/scholar-demo";
import { GazetteDemo } from "@/components/demos/gazette-demo";
import { LedgerDemo } from "@/components/demos/ledger-demo";
import { SummitDemo } from "@/components/demos/summit-demo";
import { ApplyDemo } from "@/components/demos/apply-demo";
import { AmplifyDemo } from "@/components/demos/amplify-demo";

// Demos optionally accept a `page` prop: when set they render that single page
// (used by the per-page preview route /preview/[slug]/[page]); otherwise they
// render all pages stacked (used by the gallery thumbnail /preview/[slug]).
export const demos: Record<string, (props?: { page?: string }) => React.ReactNode> = {
  synapse: SynapseDemo,
  vogue: VogueDemo,
  canvas: CanvasDemo,
  nimbus: NimbusDemo,
  atelier: AtelierDemo,
  aperture: ApertureDemo,
  saveur: SaveurDemo,
  pulseboard: PulseboardDemo,
  market: MarketDemo,
  meridian: MeridianDemo,
  estate: EstateDemo,
  voyage: VoyageDemo,
  pulse: PulseDemo,
  mediq: MediqDemo,
  scholar: ScholarDemo,
  gazette: GazetteDemo,
  ledger: LedgerDemo,
  summit: SummitDemo,
  apply: ApplyDemo,
  amplify: AmplifyDemo,
};
