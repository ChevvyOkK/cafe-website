import { useUI } from "../../context/UIContext";
import { Modal } from "../ui/Modal";

const SHORTCUTS = [
  { key: "/", action: "Focus search" },
  { key: "Escape", action: "Close modals" },
  { key: "M", action: "Scroll to menu" },
  { key: "B", action: "Open booking" },
  { key: "?", action: "Show shortcuts" },
];

export function KeyboardShortcutsModal() {
  const { shortcutsOpen, setShortcutsOpen } = useUI();
  return (
    <Modal isOpen={shortcutsOpen} onClose={() => setShortcutsOpen(false)} title="Keyboard Shortcuts">
      <ul className="space-y-3" role="list">
        {SHORTCUTS.map((s) => (
          <li key={s.key} className="flex justify-between text-sm">
            <kbd className="rounded border border-border px-2 py-1 text-gold">{s.key}</kbd>
            <span className="text-muted">{s.action}</span>
          </li>
        ))}
      </ul>
    </Modal>
  );
}

export function ShortcutsHint() {
  return (
    <p className="fixed bottom-2 left-1/2 z-[70] hidden -translate-x-1/2 text-[0.65rem] text-muted md:block">
      Press <kbd className="text-gold">?</kbd> for shortcuts
    </p>
  );
}
