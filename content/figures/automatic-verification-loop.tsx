/* @jsxRuntime automatic @jsxImportSource react */
import { Connector, Defs, Label, Node, Packet, type Point } from "uipack";
import { define, T, TP } from "./_shared";

// The expected result comes from agreed behaviour, independently of the patch.
// An agentLoop preset adds a tool inventory; this figure instead needs explicit
// failure and bounded-stop paths from the checks to the agent and the engineer.
const task: Point[] = [[156, 136], [156, 192]];
const expected: Point[] = [[272, 96], [500, 96], [500, 192]];
const patch: Point[] = [[272, 236], [384, 236]];
const pass: Point[] = [[616, 236], [744, 236]];
const fail: Point[] = [[500, 280], [500, 336], [156, 336], [156, 280]];
const stop: Point[] = [[616, 208], [680, 208], [680, 144], [892, 144], [892, 192]];
const release: Point[] = [[892, 280], [892, 384]];

const desktop = (
  <>
    <Defs id="avl" />
    <Node {...T.node} x={40} y={56} w={232} h={80} label="Agreed behaviour" sub="expected export records" icon="doc" />
    <Node {...T.node} x={40} y={192} w={232} h={88} label="Coding agent" sub="implement · repair" icon="model" flow="repair" />
    <Node {...T.node} x={384} y={192} w={232} h={88} label="Run checks" sub="tests · browser flow" icon="terminal" flow="repair" />
    <Node {...T.node} x={744} y={192} w={296} h={88} label="Engineer review" sub="results + unresolved issues" icon="user" />
    <Node {...T.node} x={744} y={384} w={296} h={80} label="Deployed smoke check" sub="known test data" icon="browser" />

    <Connector points={task} defs="avl" kind="request" />
    <Label size={T.label} x={168} y={168} text="task" anchor="start" />
    <Connector points={expected} defs="avl" />
    <Label size={T.label} x={384} y={80} text="expected output" anchor="middle" />
    <Connector points={patch} defs="avl" kind="request" flow="repair" />
    <Label size={T.label} x={328} y={224} text="patch" anchor="middle" />
    <Packet points={patch} kind="request" dur={1.4} r={4} flow="repair" />
    <Connector points={pass} defs="avl" kind="accent" />
    <Label size={T.label} x={680} y={224} text="pass evidence" anchor="middle" />
    <Connector points={fail} defs="avl" kind="change" flow="repair" />
    <Label size={T.label} x={328} y={320} text="failure output" anchor="middle" />
    <Packet points={fail} kind="change" dur={3.2} delay={-1.6} r={4} flow="repair" />
    <Connector points={stop} defs="avl" dashed />
    <Label size={T.label} x={784} y={128} text="stop · unresolved" anchor="middle" />
    <Connector points={release} defs="avl" kind="request" />
    <Label size={T.label} x={904} y={336} text="approved release" anchor="start" />
  </>
);

const mobile = (
  <>
    <Defs id="avlm" />
    <Node {...TP.node} x={72} y={32} w={264} h={72} label="Agreed behaviour" sub="expected export records" align="center" />
    <Node {...TP.node} x={72} y={168} w={264} h={80} label="Coding agent" sub="implement · repair" align="center" flow="repair" />
    <Node {...TP.node} x={72} y={336} w={264} h={80} label="Run checks" sub="tests · browser flow" align="center" flow="repair" />
    <Node {...TP.node} x={72} y={504} w={264} h={80} label="Engineer review" sub="results + unresolved issues" align="center" />
    <Node {...TP.node} x={72} y={672} w={264} h={80} label="Deployed smoke check" sub="known test data" align="center" />

    <Connector points={[[204, 104], [204, 168]]} defs="avlm" kind="request" />
    <Label size={TP.label} x={216} y={136} text="task" anchor="start" />
    <Connector points={[[336, 68], [400, 68], [400, 376], [336, 376]]} defs="avlm" />
    <Label size={TP.label} x={392} y={296} text="expected output" anchor="end" />
    <Connector points={[[204, 248], [204, 336]]} defs="avlm" kind="request" flow="repair" />
    <Label size={TP.label} x={192} y={288} text="patch" anchor="end" />
    <Packet points={[[204, 248], [204, 336]]} kind="request" dur={1.4} r={4} flow="repair" />
    <Connector points={[[72, 376], [32, 376], [32, 208], [72, 208]]} defs="avlm" kind="change" flow="repair" />
    <Label size={TP.label} x={40} y={320} text="failure output" anchor="start" />
    <Packet points={[[72, 376], [32, 376], [32, 208], [72, 208]]} kind="change" dur={3.2} delay={-1.6} r={4} flow="repair" />
    <Connector points={[[204, 416], [204, 504]]} defs="avlm" kind="accent" />
    <Label size={TP.label} x={216} y={456} text="pass evidence" anchor="start" />
    <Connector points={[[336, 392], [368, 392], [368, 544], [336, 544]]} defs="avlm" dashed />
    <Label size={TP.label} x={360} y={488} text="unresolved" anchor="end" />
    <Connector points={[[204, 584], [204, 672]]} defs="avlm" kind="request" />
    <Label size={TP.label} x={216} y={632} text="approved release" anchor="start" />
  </>
);

const alt = "Agreed behaviour supplies both the coding task and independent expected output. The coding agent sends a patch to tests and browser checks. Failures return to the agent for repair and another run. Passing evidence, or unresolved failures when the loop stops, reaches an engineer for review. An approved release gets a smoke check on the deployed version with known test data.";

export default define({
  alt,
  viewBox: "0 0 1080 504",
  children: desktop,
  mobile: { alt, viewBox: "0 0 440 792", children: mobile },
});
