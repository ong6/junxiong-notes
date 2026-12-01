/* @jsxRuntime automatic @jsxImportSource react */
import { Connector, Defs, Group, Node, Packet } from "uipack";
import { define, T, TP, Text } from "./_shared";

// One question decides where an instruction lives: does the model already do it when asked?
// Left: jobs that tied with and without a skill, plus "80/20 this". Right: jobs a skill moved
// (unslop's framework swap, decide's risk score). Scores from the two tests in the post.

const prompted: [string, string][] = [
  ["\"80/20 this\"", "two words in the chat"],
  ["Trim tests", "tie with no skill"],
  ["Delete dead code", "tie with no skill"],
  ["Restyle prompts", "tie with no skill"],
];
const skilled: [string, string][] = [
  ["Swap hand-rolled code for libraries", "0 of 3 → 3 of 3 (unslop)"],
  ["Say how a pick fails, when to back out", "64 → 100 (decide)"],
];

export default define({
  alt: "A question at the top asks whether the model already does the job when asked. Yes leads left to a box labelled 'a prompt is enough', holding 80/20 this, trimming tests, deleting dead code and restyling prompts, where a skill tied with no skill. No leads right to a box labelled 'a skill earns its place', holding swapping hand-rolled code for libraries, which went from 0 of 3 to 3 of 3 with the unslop skill, and saying how a pick fails and when to back out, which went from 64 to 100 with the decide skill.",
  viewBox: "0 0 1080 416",
  children: (
    <>
      <Defs id="pos" />
      <Node {...T.node} x={360} y={24} w={360} h={64} label="Does the model do it when asked?" icon="model" />
      <Connector points={[[540, 88], [540, 116], [276, 116], [276, 160]]} defs="pos" kind="request" />
      <Connector points={[[540, 88], [540, 116], [804, 116], [804, 160]]} defs="pos" kind="accent" />
      <Packet points={[[540, 88], [540, 116], [804, 116], [804, 160]]} kind="accent" dur={2} r={4} />
      <Text x={300} y={108}>yes</Text>
      <Text x={780} y={108}>no</Text>
      <Group titleSize={T.label} x={24} y={160} w={504} h={232} title="A prompt is enough" variant="dashed">
        {prompted.map(([label, sub], i) => (
          <Node key={label} {...T.compact} x={48 + (i % 2) * 236} y={208 + Math.floor(i / 2) * 88} w={220} h={64} label={label} sub={sub} />
        ))}
      </Group>
      <Group titleSize={T.label} x={552} y={160} w={504} h={232} title="A skill earns its place" variant="dashed" accent>
        {skilled.map(([label, sub], i) => (
          <Node key={label} {...T.compact} x={576} y={208 + i * 88} w={456} h={64} label={label} sub={sub} accent />
        ))}
      </Group>
    </>
  ),
  mobile: {
    alt: "A question asks whether the model already does the job when asked. If yes, a prompt is enough: 80/20 this, trimming tests, deleting dead code and restyling prompts, which tied with no skill. If no, a skill earns its place: swapping hand-rolled code for libraries (0 of 3 to 3 of 3 with unslop) and saying how a pick fails and when to back out (64 to 100 with decide).",
    viewBox: "0 0 440 816",
    children: (
      <>
        <Defs id="posm" />
        <Node {...TP.node} x={32} y={16} w={376} h={56} label="Does the model do it when asked?" icon="model" />
        <Connector points={[[220, 72], [220, 104]]} defs="posm" kind="request" />
        <Text x={248} y={94} size={TP.label}>yes</Text>
        <Group titleSize={TP.label} x={16} y={104} w={408} h={360} title="A prompt is enough" variant="dashed">
          {prompted.map(([label, sub], i) => (
            <Node key={label} {...TP.node} x={40} y={152 + i * 76} w={360} h={56} label={label} sub={sub} />
          ))}
        </Group>
        <Text x={220} y={500} size={TP.label} accent>no: the model skips it</Text>
        <Group titleSize={TP.label} x={16} y={528} w={408} h={272} title="A skill earns its place" variant="dashed" accent>
          {skilled.map(([label, sub], i) => (
            <Node key={label} {...TP.node} x={40} y={576 + i * 112} w={360} h={88} label={label} sub={sub} accent />
          ))}
        </Group>
      </>
    ),
  },
});
