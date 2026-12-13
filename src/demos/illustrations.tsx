import { ComponentType } from "react";
import type { DemoPair } from "./types";
import { avatar, cover, center } from "./helpers";
import { AgentTeam } from "@affectui/illustrations/agent-team";
import { CoverFlow } from "@affectui/illustrations/cover-flow";
import { EmptyCalendar } from "@affectui/illustrations/empty-calendar";
import { EnrichmentOrbit } from "@affectui/illustrations/enrichment-orbit";
import { FrostCloud } from "@affectui/illustrations/frost-cloud";
import { GhostedChat } from "@affectui/illustrations/ghosted-chat";
import { GlowCloud } from "@affectui/illustrations/glow-cloud";
import { IntegrationBeam } from "@affectui/illustrations/integration-beam";
import { IntegrationGrid } from "@affectui/illustrations/integration-grid";
import { LayerStack } from "@affectui/illustrations/layer-stack";
import { LeadSourcing } from "@affectui/illustrations/lead-sourcing";
import { LogoCluster } from "@affectui/illustrations/logo-cluster";
import { ModelOrbit } from "@affectui/illustrations/model-orbit";
import { ModelWheel } from "@affectui/illustrations/model-wheel";
import { RegionDach } from "@affectui/illustrations/region-dach";
import { SideFolder } from "@affectui/illustrations/side-folder";
import { TabOverload } from "@affectui/illustrations/tab-overload";
import { TeamInvite } from "@affectui/illustrations/team-invite";

type Any = ComponentType<any>;
const single = (C: Any): DemoPair => ({
  clean: () => (
    <div style={center}>
      <C />
    </div>
  ),
});

export const agentTeam: DemoPair = {
  clean: () => (
    <div style={{ maxWidth: 460, margin: "0 auto" }}>
      <AgentTeam
        prompt="组建一个团队来处理我的入站线索"
        members={[
          { role: "首席研究员", avatar: avatar("Lena"), tools: ["linkedin", "hubspot"] },
          { role: "入站筛选员", avatar: avatar("Theo"), tools: ["hubspot", "slack"] },
          { role: "外拓销售", avatar: avatar("Noah"), tools: ["gmail", "salesforce"] },
        ]}
      />
    </div>
  ),
};

export const coverFlow: DemoPair = {
  clean: () => (
    <div style={{ maxWidth: 460, margin: "0 auto" }}>
      <CoverFlow
        aria-label="新发布"
        items={[
          { id: 1, title: "低潮", subtitle: "Mara Lind", image: cover("低潮", "#0c4a6e", "#38bdf8") },
          { id: 2, title: "夜驾", subtitle: "Okto", image: cover("夜驾", "#1e1b4b", "#818cf8") },
          { id: 3, title: "纸月亮", subtitle: "Ilse & June", image: cover("纸月亮", "#3b0764", "#f0abfc") },
          { id: 4, title: "晨雾", subtitle: "Ren Voo", image: cover("晨雾", "#064e3b", "#6ee7b7") },
        ]}
      />
    </div>
  ),
};

export const emptyCalendar = single(EmptyCalendar);
export const enrichmentOrbit = single(EnrichmentOrbit);
export const ghostedChat = single(GhostedChat);
export const integrationBeam = single(IntegrationBeam);
export const leadSourcing = single(LeadSourcing);
export const logoCluster = single(LogoCluster);
export const modelOrbit = single(ModelOrbit);
export const modelWheel = single(ModelWheel);
export const sideFolder = single(SideFolder);
export const tabOverload = single(TabOverload);

export const frostCloud: DemoPair = { clean: () => <div style={center}><FrostCloud color="orange" /></div> };
export const glowCloud: DemoPair = { clean: () => <div style={center}><GlowCloud color="blue" /></div> };

export const integrationGrid: DemoPair = {
  clean: () => (
    <div style={{ maxWidth: 440, margin: "0 auto" }}>
      <IntegrationGrid
        mark={
          <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
            <circle cx="20" cy="20" r="16" fill="none" stroke="#0190fe" strokeWidth="4" />
            <circle cx="20" cy="20" r="5" fill="#0190fe" />
          </svg>
        }
      />
    </div>
  ),
};

export const layerStack: DemoPair = {
  clean: () => (
    <div style={{ maxWidth: 460, margin: "0 auto" }}>
      <LayerStack
        items={[
          { title: "由事件触发", hint: "Webhooks", icon: "bolt" },
          { title: "基于你的数据", hint: "Context", icon: "database" },
          { title: "连接你的应用", hint: "APIs", icon: "plug" },
          { title: "兼容任何模型", hint: "Routing", icon: "spark" },
          { title: "每一步可追溯", hint: "Logs", icon: "pulse" },
        ]}
      />
    </div>
  ),
};

export const regionDach: DemoPair = { clean: () => <div style={{ maxWidth: 420, margin: "0 auto" }}><RegionDach /></div> };

export const teamInvite: DemoPair = {
  clean: () => (
    <div style={{ maxWidth: 420, margin: "0 auto" }}>
      <TeamInvite avatars={[{ src: avatar("Maya"), name: "Maya" }, { src: avatar("Finn"), name: "Finn" }, { src: avatar("Lea"), name: "Lea" }]} />
    </div>
  ),
};
