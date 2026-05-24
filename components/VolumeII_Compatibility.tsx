import Reveal from "./Reveal";
import VolumeHead from "./VolumeHead";

// Volume II — Compatibility. The "two-line install" article.
// Side-by-side: editorial copy on the left, code diff on the right.

export default function VolumeIICompatibility() {
  return (
    <section className="py-24 sm:py-28 bg-bone" id="vol-iii">
      <div className="container-edit">
        <Reveal>
          <VolumeHead
            numeral="III"
            title="Change two lines, you're done"
            aside={<span className="kicker">works with the openai sdk</span>}
          />
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mt-14">
          {/* Left: editorial article */}
          <Reveal>
            <article className="max-w-[52ch] text-[15px] leading-[1.75] text-ink-2 space-y-5">
              <p>
                cheaperai uses the same API format OpenAI does. Streaming,
                function calls, image inputs, JSON mode — all still work.
              </p>
              <p>
                That means you keep your OpenAI library. Just point
                <code className="font-mono text-[13px] mx-1 px-1.5 py-0.5 bg-paper border border-rule rounded">base_url</code>
                at <code className="font-mono text-[13px] mx-1 px-1.5 py-0.5 bg-paper border border-rule rounded">api.cheaperai.tech/v1</code>,
                paste in your cheaperai key, and you&apos;re done. The rest
                of your code keeps running.
              </p>
              <p>
                Vercel AI SDK, LangChain, LlamaIndex and LiteLLM all work
                the same way — nothing custom needed.
              </p>

              <ol className="list-none space-y-4 pt-4 border-t border-rule mt-8">
                <li className="grid grid-cols-[auto_1fr] gap-4">
                  <span className="font-mono text-[11px] tracking-kicker text-ink-3 pt-1">01</span>
                  <span><span className="text-ink">Sign up.</span> Pick a plan and copy your new API key.</span>
                </li>
                <li className="grid grid-cols-[auto_1fr] gap-4">
                  <span className="font-mono text-[11px] tracking-kicker text-ink-3 pt-1">02</span>
                  <span><span className="text-ink">Change two lines.</span> The API URL and the key — that&apos;s it.</span>
                </li>
                <li className="grid grid-cols-[auto_1fr] gap-4">
                  <span className="font-mono text-[11px] tracking-kicker text-ink-3 pt-1">03</span>
                  <span><span className="text-ink">Run it.</span> Same models, same speed, 60% off your bill.</span>
                </li>
              </ol>
            </article>
          </Reveal>

          {/* Right: editorial code diff */}
          <Reveal delay={0.1}>
            <pre className="code whitespace-pre">
              <span className="c-com"># before — direct openai</span>{"\n"}
              <span className="c-kw">from</span> openai <span className="c-kw">import</span> OpenAI{"\n\n"}
              client = OpenAI({"\n"}
              {"  "}<span className="c-del">base_url=&quot;https://api.openai.com/v1&quot;</span>,{"\n"}
              {"  "}<span className="c-add">base_url=&quot;https://api.cheaperai.tech/v1&quot;</span>,{"\n"}
              {"  "}<span className="c-del">api_key=&quot;sk-...&quot;</span>,{"\n"}
              {"  "}<span className="c-add">api_key=&quot;ck-...&quot;</span>,{"\n"}
              ){"\n\n"}
              <span className="c-com"># everything below is unchanged</span>{"\n"}
              resp = client.chat.completions.create({"\n"}
              {"  "}model=<span className="c-str">&quot;claude-3.5-sonnet&quot;</span>,{"\n"}
              {"  "}messages=[&#123;<span className="c-str">&quot;role&quot;</span>: <span className="c-str">&quot;user&quot;</span>, <span className="c-str">&quot;content&quot;</span>: <span className="c-str">&quot;hi&quot;</span>&#125;],{"\n"}
              {"  "}stream=<span className="c-kw">True</span>,{"\n"}
              )
            </pre>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
