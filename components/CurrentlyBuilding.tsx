import Link from "next/link";
import { development, type DevStatus } from "@/content/development";
import s from "./CurrentlyBuilding.module.css";

const ORDER: DevStatus[] = ["In progress", "Next up", "Planned", "Done"];

export function CurrentlyBuilding({ compact = false }: { compact?: boolean }) {
  const items = [...development].sort((a, b) => ORDER.indexOf(a.status) - ORDER.indexOf(b.status));
  return (
    <div className={s.wrap}>
      <ol className={s.list}>
        {items.map((d) => (
          <li key={d.title} className={`glass ${s.item}`}>
            <span className={`${s.status} ${s[d.status.replace(" ", "")]}`}>{d.status}</span>
            <div className={s.body}>
              <h3>{d.title}</h3>
              {!compact && <p>{d.why}</p>}
              {d.buildsOn && !compact && (
                <Link href={d.buildsOn.href} className={s.link}>Builds on: {d.buildsOn.label} →</Link>
              )}
            </div>
          </li>
        ))}
      </ol>
      <p className={s.note}>Status is kept current. Nothing is listed as complete until it is.</p>
    </div>
  );
}
