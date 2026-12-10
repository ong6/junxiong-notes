/* @jsxRuntime automatic @jsxImportSource react */
import { Connector, Defs, Label, Node, Packet, type Point } from "uipack";
import { define, T, TP } from "./_shared";

// What happens when an engineer disagrees: the harness logs the override and follows the
// engineer's route. Overrides that keep coming back feed one of two fixes: a missing fact
// goes into knowledge; a rule that is too strict gets loosened, with the overrides as its evidence.

const propose: Point[] = [[256, 120], [360, 120]];
const follow: Point[] = [[592, 120], [720, 120]];
const log: Point[] = [[476, 160], [476, 232]];
const toFact: Point[] = [[476, 312], [476, 344], [212, 344], [212, 376]];
const toRule: Point[] = [[476, 312], [476, 344], [760, 344], [760, 376]];

const desktop = (
  <>
    <Defs id="ovl" />
    <Node {...T.node} x={24} y={80} w={232} h={80} label="Harness step" sub="its planned route" icon="tool" />
    <Node {...T.node} x={360} y={80} w={232} h={80} label="Engineer overrides" sub="a different route" icon="user" />
    <Node {...T.node} x={720} y={80} w={336} h={80} label="Follow the engineer" sub="for the rest of the work" accent />
    <Node {...T.node} x={360} y={232} w={232} h={80} label="Override log" sub="what, who, why" icon="doc" />
    <Node {...T.node} x={56} y={376} w={312} h={80} label="Add the missing fact" sub="knowledge updates itself" icon="doc" />
    <Node {...T.node} x={600} y={376} w={320} h={80} label="Loosen the rule" sub="change ships with its overrides" icon="lock" />

    <Connector points={propose} defs="ovl" />
    <Label size={T.label} x={308} y={104} text="proposes" anchor="middle" />
    <Connector points={follow} defs="ovl" kind="accent" />
    <Packet points={follow} kind="accent" dur={1.6} r={4} />
    <Label size={T.label} x={656} y={104} text="new route" anchor="middle" />
    <Connector points={log} defs="ovl" kind="change" />
    <Packet points={log} kind="change" dur={1.4} delay={-0.5} r={4} />
    <Label size={T.label} x={488} y={200} text="logged" anchor="start" />
    <Connector points={toFact} defs="ovl" kind="change" dashed />
    <Label size={T.label} x={488} y={332} text="recurring" anchor="start" />
    <Label size={T.label} x={324} y={336} text="a fact was missing" anchor="middle" />
    <Connector points={toRule} defs="ovl" kind="change" dashed />
    <Label size={T.label} x={672} y={336} text="the rule is too strict" anchor="middle" />
  </>
);

const mobile = (
  <>
    <Defs id="ovlm" />
    <Node {...TP.node} x={72} y={16} w={296} h={64} label="Harness step" sub="its planned route" icon="tool" />
    <Node {...TP.node} x={72} y={128} w={296} h={64} label="Engineer overrides" sub="a different route" icon="user" />
    <Node {...TP.node} x={72} y={240} w={296} h={64} label="Follow the engineer" sub="for the rest of the work" accent />
    <Node {...TP.node} x={72} y={368} w={296} h={64} label="Override log" sub="what, who, why" icon="doc" />
    <Node {...TP.node} x={16} y={512} w={196} h={80} label="Add the fact" sub="to knowledge" />
    <Node {...TP.node} x={228} y={512} w={196} h={80} label="Loosen the rule" sub="with its overrides" />

    <Connector points={[[220, 80], [220, 128]]} defs="ovlm" />
    <Label size={TP.label} x={232} y={108} text="proposes" anchor="start" />
    <Connector points={[[220, 192], [220, 240]]} defs="ovlm" kind="accent" />
    <Packet points={[[220, 192], [220, 240]]} kind="accent" dur={1.2} r={4} />
    <Label size={TP.label} x={232} y={220} text="new route" anchor="start" />
    <Connector points={[[72, 160], [40, 160], [40, 400], [72, 400]]} defs="ovlm" kind="change" />
    <Packet points={[[72, 160], [40, 160], [40, 400], [72, 400]]} kind="change" dur={2} r={4} />
    <Label size={TP.label} x={48} y={340} text="logged" anchor="start" />
    <Connector points={[[160, 432], [160, 472], [114, 472], [114, 512]]} defs="ovlm" kind="change" dashed />
    <Connector points={[[280, 432], [280, 472], [326, 472], [326, 512]]} defs="ovlm" kind="change" dashed />
    <Label size={TP.label} x={220} y={464} text="recurring" anchor="middle" />
  </>
);

const alt =
  "The harness proposes a step on its planned route. The engineer overrides it with a different route, and the harness follows the engineer for the rest of the work. The override is logged with what, who and why. Overrides that keep recurring lead to one of two fixes: add the missing fact to knowledge, which updates itself, or loosen the rule, with the overrides shipped as the evidence for the change.";

export default define({
  alt,
  viewBox: "0 0 1080 480",
  children: desktop,
  mobile: { alt, viewBox: "0 0 440 608", children: mobile },
});
