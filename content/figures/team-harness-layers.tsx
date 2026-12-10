/* @jsxRuntime automatic @jsxImportSource react */
import { Connector, Defs, Group, Label, Node, Packet, type Point } from "uipack";
import { define, T, TP } from "./_shared";

// The three layers of a team harness. The engineer steers through all of them; knowledge
// (the accent) is the layer every client reads; logic splits into what keeps and what expires.
// Band heights are equal on purpose: no measurement backs a size for any layer.

const knowledge: [string, string][] = [
  ["How deploys work", "the internal pipeline"],
  ["What v1 did", "records of past work"],
  ["How parts link", "the business map"],
];
const clients = ["Claude Code", "Codex", "Trae"];

const steer: Point[] = [[200, 272], [320, 272]];

const desktop = (
  <>
    <Defs id="thl" />
    <Node {...T.node} x={24} y={224} w={176} h={96} label="Engineer" sub="steers, overrides" icon="user" />
    <Connector points={steer} defs="thl" kind="request" />
    <Packet points={steer} kind="request" dur={1.6} r={4} />
    <Label size={T.label} x={260} y={256} text="intent" anchor="middle" />

    <Group titleSize={T.label} x={320} y={24} w={736} h={136} title="Logic: hooks, gates, scripts" variant="dashed">
      <Node {...T.compact} x={344} y={64} w={336} h={72} label="Coordination" sub="claims, release gates · keeps" icon="lock" />
      <Node {...T.compact} x={696} y={64} w={336} h={72} label="Model gaps" sub="wiki reminders · expires" icon="clock" dashed />
    </Group>

    <Group titleSize={T.label} x={320} y={184} w={736} h={136} title="Knowledge: Markdown every client reads" variant="dashed" accent>
      {knowledge.map(([label, sub], i) => (
        <Node key={label} {...T.compact} x={344 + i * 240} y={224} w={216} h={72} label={label} sub={sub} icon="doc" accent />
      ))}
    </Group>

    <Group titleSize={T.label} x={320} y={344} w={736} h={112} title="Stock harness: each engineer's client" variant="dashed">
      {clients.map((label, i) => (
        <Node key={label} {...T.compact} x={344 + i * 240} y={384} w={216} h={48} label={label} icon="terminal" />
      ))}
    </Group>
  </>
);

const mobile = (
  <>
    <Defs id="thlm" />
    <Node {...TP.node} x={72} y={16} w={296} h={64} label="Engineer" sub="steers, overrides" icon="user" />
    <Connector points={[[220, 80], [220, 112]]} defs="thlm" kind="request" />
    <Packet points={[[220, 80], [220, 112]]} kind="request" dur={1.2} r={4} />

    <Group titleSize={TP.label} x={16} y={112} w={408} h={192} title="Logic" variant="dashed">
      <Node {...TP.node} x={40} y={152} w={360} h={60} label="Coordination" sub="claims, gates · keeps" icon="lock" />
      <Node {...TP.node} x={40} y={224} w={360} h={60} label="Model gaps" sub="wiki reminders · expires" icon="clock" dashed />
    </Group>

    <Group titleSize={TP.label} x={16} y={328} w={408} h={264} title="Knowledge: every client reads it" variant="dashed" accent>
      {knowledge.map(([label, sub], i) => (
        <Node key={label} {...TP.node} x={40} y={368 + i * 72} w={360} h={60} label={label} sub={sub} icon="doc" accent />
      ))}
    </Group>

    <Group titleSize={TP.label} x={16} y={616} w={408} h={112} title="Stock harness" variant="dashed">
      <Node {...TP.node} x={40} y={656} w={360} h={52} label="Claude Code · Codex · Trae" icon="terminal" />
    </Group>
  </>
);

const alt =
  "An engineer, who steers and can override, sends intent into three stacked layers. The top layer is logic: hooks, gates and scripts, split into coordination such as claims and release gates, which keeps, and model gaps such as wiki reminders, which expires. The middle layer, highlighted, is knowledge in Markdown that every client reads: how deploys work, what v1 did and how the business's parts link. The bottom layer is the stock harness, each engineer's client: Claude Code, Codex or Trae.";

export default define({
  alt,
  viewBox: "0 0 1080 480",
  children: desktop,
  mobile: { alt, viewBox: "0 0 440 744", children: mobile },
});
