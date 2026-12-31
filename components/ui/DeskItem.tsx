import type { ReactNode } from "react";
import { Picture } from "@/components/art/Desk";

export type DeskNote = { text: string; x: number; y: number };

type Props = { name: string; label: string; text: string; onNote: (note: DeskNote | null) => void; still?: string; children?: ReactNode };

/**
 * An object on the opening desk. Pointing at it, tapping it or focusing it plays its movement
 * (named after the item in globals.css) and shows a short note above it.
 * `still` is an extra picture that stays put while the object moves, such as a plant's pot.
 */
export function DeskItem({ name, label, text, onNote, still, children }: Props) {
  function play(button: HTMLElement) {
    button.removeAttribute("data-play");
    void button.offsetWidth; // lets the same animation start again
    button.setAttribute("data-play", "");
    const view = button.closest(".stage-view")!.getBoundingClientRect();
    const box = button.getBoundingClientRect();
    const half = 124; // half the note's width plus a margin
    const middle = box.left + box.width / 2 - view.left;
    onNote({ text, x: Math.min(view.width - half, Math.max(half, middle)), y: box.top - view.top - 6 });
  }
  return (
    <button
      type="button"
      className={`desk-item item-${name}`}
      aria-label={`${label}. ${text}`}
      onPointerEnter={(event) => event.pointerType === "mouse" && play(event.currentTarget)}
      onPointerLeave={(event) => event.pointerType === "mouse" && onNote(null)}
      onFocus={(event) => event.currentTarget.matches(":focus-visible") && play(event.currentTarget)}
      onBlur={() => onNote(null)}
      onClick={(event) => play(event.currentTarget)}
    >
      <Picture name={`${still ?? name}-shadow`} className="item-shadow" />
      {still && <Picture name={still} className="item-still" />}
      <Picture name={name} className="item-body" />
      {children}
    </button>
  );
}
