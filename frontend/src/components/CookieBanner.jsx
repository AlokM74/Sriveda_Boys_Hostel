import { useEffect, useState } from "react";
import { getConsent, setConsent } from "../cookies";
import { btnGhost, btnGold } from "./ui";

export default function CookieBanner() {
  const [show, setShow] = useState(getConsent() === null);
  const [custom, setCustom] = useState(false);
  const [prefs, setPrefs] = useState(getConsent()?.preferences ?? true);

  useEffect(() => {
    const open = () => { setPrefs(getConsent()?.preferences ?? true); setCustom(true); setShow(true); };
    window.addEventListener("open-cookie-settings", open);
    return () => window.removeEventListener("open-cookie-settings", open);
  }, []);

  const save = (preferences) => { setConsent({ necessary: true, preferences }); setShow(false); setCustom(false); };
  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-60 border-t-4 border-gold bg-navy p-4 text-white shadow-2xl">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="text-sm">
          <p className="font-semibold">We use cookies</p>
          <p className="text-gray-300">Essential cookies keep the site working. Optional preference cookies remember your room filters and recently viewed rooms. We never store personal details in cookies.</p>
          {custom && (
            <div className="mt-3 space-y-2">
              <label className="flex items-center gap-2"><input type="checkbox" checked disabled /> Essential (always on)</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={prefs} onChange={(e) => setPrefs(e.target.checked)} /> Preferences (filters, recently viewed)</label>
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {custom ? (
            <button className={btnGold} onClick={() => save(prefs)}>Save choices</button>
          ) : (
            <>
              <button className={btnGhost + " text-navy!"} onClick={() => setCustom(true)}>Customize</button>
              <button className={btnGhost + " text-navy!"} onClick={() => save(false)}>Reject optional</button>
              <button className={btnGold} onClick={() => save(true)}>Accept all</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
