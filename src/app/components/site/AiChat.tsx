import { useState } from "react";
import { ArrowUp, Check } from "lucide-react";
import type { Chat } from "../../data/integrations";
import { cn } from "../ui/utils";

/**
 * A chat in the visitor's own AI app: a question, what Loraloop read, the answer, and a button to approve
 * the next step. The tabs switch the question. Every chat sits in the same grid cell, so the box keeps the
 * height of the tallest one and nothing jumps.
 */
export function AiChat({ name, logo, chats, audience }: { audience?: string; name: string; logo: string; chats: Chat[] }) {
  const [at, setAt] = useState(0);
  const [done, setDone] = useState<Record<number, boolean>>({});
  return (
    <div className="ig-chat">
      <div className="ig-app">
        <img src={`/home-2/logos/${logo}`} alt="" width={22} height={22} />
        <b>{name}</b>
        <span><img src="/home-2/favicon.svg" alt="" width={16} height={16} />{audience ? "Example data" : "Loraloop connected"}</span>
      </div>
      <div className="ig-tabs" role="group" aria-label="Example questions">
        {chats.map((c, i) => (
          <button key={c.tab} type="button" aria-pressed={i === at} onClick={() => { setAt(i); setDone({}); if (audience) window.minilytics?.("goal", "workflow_preview", { audience, task: c.tab }); }}>{c.tab}</button>
        ))}
      </div>
      <div className="ig-talk">
        {chats.map((c, i) => (
          <div key={c.tab} className={cn(i === at && "on")} aria-hidden={i !== at}>
            <p className="ig-you">{c.ask}</p>
            <p className="ig-read">
              <span>{c.reads.map(([img, tool]) => <img key={tool} src={`/home-2/logos/${img}`} alt="" width={16} height={16} />)}</span>
              Loraloop checked {c.reads.map(([, tool]) => tool).join(", ")}
            </p>
            <p className="ig-say">{c.answer}</p>
            <ul>
              {c.rows.map((r) => (
                <li key={r.name}><span>{r.name}</span><b data-tone={r.tone}>{r.value}</b></li>
              ))}
            </ul>
            <div className="ig-next" aria-live={i === at ? "polite" : undefined}>
              {done[i] ? (
                <p className="ig-done"><Check aria-hidden="true" />{c.next.done}</p>
              ) : (
                <>
                  <p>{c.next.text}</p>
                  <button type="button" tabIndex={i === at ? 0 : -1} onClick={() => {
                    setDone({ [i]: true });
                    if (audience) window.minilytics?.("goal", "store_demo_complete", { audience, task: c.tab });
                  }}>{c.next.yes}</button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="ig-box" aria-hidden="true"><span>Ask {name}</span><i><ArrowUp /></i></div>
    </div>
  );
}
