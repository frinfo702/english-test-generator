import { useRef, useState, type ChangeEvent } from "react";
import { toast } from "sonner";
import { SectionHeader } from "../../components/layout/SectionHeader";
import { PixelIcon } from "../../components/pixel/PixelIcon";
import { Button } from "../../components/ui/Button";
import { useTheme } from "../../hooks/useTheme";
import { MakerLogo } from "../../components/ui/MakerLogo";
import { PoweredByGateway } from "../../components/ui/VercelMark";
import {
  checkGatewayKey,
  clearGatewayKey,
  DEFAULT_MODEL,
  GatewayError,
  loadScoringSettings,
  RECOMMENDED_MODELS,
  saveGatewayKey,
  saveGatewayModel,
  saveScoringMode,
  type ScoringMode,
} from "../../lib/aiGateway";
import {
  checkAccessCode,
  loadKey,
  saveKey,
  type KeyName,
} from "../../lib/apiKeys";
import { exportBackup, importBackup } from "../../lib/attempts";
import dialogStyles from "../../components/layout/LegacyHistoryNotice.module.css";
import styles from "./SettingsPage.module.css";

// The page Vercel's own "authentication failed" error links to.
const CREATE_KEY_URL =
  "https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys%3FshowCreateKeyModal";
const MODELS_URL = "https://vercel.com/ai-gateway/models";

type Check =
  | { state: "idle" }
  | { state: "checking" }
  | { state: "ok"; balance: number | null }
  | { state: "error"; message: string };

function maskKey(key: string) {
  return key.length > 10 ? `${key.slice(0, 4)}…${key.slice(-4)}` : "••••";
}

const MAKER_NAMES = { anthropic: "Anthropic", openai: "OpenAI" };

const usd = (n: number) => `$${n.toFixed(2)}`;

/** Open eye = press to show; struck eye = press to hide. */
function EyeIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
      {!open && <path d="M4 4l16 16" />}
    </svg>
  );
}

/** One labelled setting: a row of its section's panel. */
function Row({
  label,
  icon,
  children,
}: {
  label: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className={styles.row}>
      <h3 className={styles.rowLabel}>
        {icon}
        {label}
      </h3>
      <div className={styles.rowBody}>{children}</div>
    </div>
  );
}

function AiScoringSection() {
  const [settings, setSettings] = useState(loadScoringSettings);
  const [draft, setDraft] = useState("");
  const [reveal, setReveal] = useState(false);
  const [check, setCheck] = useState<Check>({ state: "idle" });
  const recommended = RECOMMENDED_MODELS.some((m) => m.id === settings.model);
  const [custom, setCustom] = useState(recommended ? "" : settings.model);

  const refresh = () => setSettings(loadScoringSettings());

  const verify = async (key: string) => {
    setCheck({ state: "checking" });
    try {
      setCheck({ state: "ok", balance: await checkGatewayKey(key) });
      return true;
    } catch (e) {
      setCheck({
        state: "error",
        message: e instanceof Error ? e.message : String(e),
      });
      return !(e instanceof GatewayError && e.kind === "auth");
    }
  };

  const handleSave = async () => {
    const key = draft.trim();
    if (!key) return;
    // A rejected key is never stored; an unreachable gateway is not the key's fault.
    if (!(await verify(key))) return;
    saveGatewayKey(key);
    setDraft("");
    setReveal(false);
    refresh();
    toast.success("Key saved");
  };

  const chooseMode = (mode: ScoringMode) => {
    saveScoringMode(mode);
    refresh();
  };

  const chooseModel = (model: string) => {
    saveGatewayModel(model);
    refresh();
  };

  const auto = settings.mode === "auto" && !!settings.key;

  return (
    <section
      id="ai-scoring"
      className={styles.section}
      aria-labelledby="ai-title"
    >
      <header className={styles.sectionHead}>
        <h2 id="ai-title" className={styles.sectionTitle}>
          AI scoring
        </h2>
        <PoweredByGateway prefix="" />
      </header>

      <div className={styles.panel}>
        <Row label="Key">
          {settings.key ? (
            <div className={styles.saved}>
              <span className={styles.savedKey}>{maskKey(settings.key)}</span>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => void verify(settings.key!)}
                disabled={check.state === "checking"}
              >
                Check
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  const removed = settings.key!;
                  clearGatewayKey();
                  setCheck({ state: "idle" });
                  refresh();
                  toast("Key removed", {
                    action: {
                      label: "Undo",
                      onClick: () => {
                        saveGatewayKey(removed);
                        refresh();
                      },
                    },
                  });
                }}
              >
                Remove
              </Button>
            </div>
          ) : (
            <form
              className={styles.inline}
              onSubmit={(e) => {
                e.preventDefault();
                void handleSave();
              }}
            >
              <div className={styles.keyField}>
                <label className={styles.fill}>
                  <span className="sr-only">AI Gateway API key</span>
                  <input
                    type={reveal ? "text" : "password"}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Paste your key"
                    autoComplete="off"
                    spellCheck={false}
                    className={styles.input}
                  />
                </label>
                <button
                  type="button"
                  className={styles.reveal}
                  onClick={() => setReveal((v) => !v)}
                  aria-pressed={reveal}
                  aria-label="Show key"
                >
                  <EyeIcon open={!reveal} />
                </button>
              </div>
              <Button
                size="sm"
                type="submit"
                variant={draft.trim() ? "primary" : "secondary"}
                disabled={!draft.trim() || check.state === "checking"}
              >
                Save
              </Button>
            </form>
          )}
          <p className={styles.check} aria-live="polite">
            {check.state === "checking" && "Checking with AI Gateway…"}
            {check.state === "ok" &&
              (check.balance === null
                ? "Key works."
                : `Key works · ${usd(check.balance)} credit left.`)}
            {check.state === "error" && (
              <span className={styles.checkError}>{check.message}</span>
            )}
          </p>
          <p className={styles.hint}>
            <a href={CREATE_KEY_URL} target="_blank" rel="noreferrer">
              Create a key ↗
            </a>
          </p>
        </Row>

        <Row label="Model">
          <div
            className={styles.models}
            role="radiogroup"
            aria-label="Recommended models"
          >
            {RECOMMENDED_MODELS.map((m) => (
              <label key={m.id} className={styles.model}>
                <input
                  type="radio"
                  name="model"
                  checked={settings.model === m.id}
                  onChange={() => chooseModel(m.id)}
                />
                <MakerLogo maker={m.maker} />
                <span className={styles.modelText}>
                  <span className={styles.modelName}>
                    {m.name}
                    {m.id === DEFAULT_MODEL && (
                      <span className={styles.tag}>Default</span>
                    )}
                  </span>
                  <span className={styles.hint}>{m.pitch}</span>
                </span>
                <span
                  className={styles.modelMeta}
                  title={`${MAKER_NAMES[m.maker]} · input / output per 1M tokens`}
                >
                  {usd(m.price[0])} / {usd(m.price[1])}
                </span>
              </label>
            ))}
          </div>
          <details className={styles.other} open={!recommended}>
            <summary>Other model…</summary>
            <form
              className={styles.inline}
              onSubmit={(e) => {
                e.preventDefault();
                if (custom.trim()) chooseModel(custom);
              }}
            >
              <label className={styles.fill}>
                <span className="sr-only">Another AI Gateway model ID</span>
                <input
                  value={custom}
                  onChange={(e) => setCustom(e.target.value)}
                  placeholder="Another model, e.g. openai/gpt-5.6-luna"
                  spellCheck={false}
                  className={[
                    styles.input,
                    !recommended ? styles.inputActive : "",
                  ].join(" ")}
                />
              </label>
              <Button
                size="sm"
                variant="secondary"
                type="submit"
                disabled={!custom.trim() || custom.trim() === settings.model}
              >
                Use
              </Button>
            </form>
          </details>
          <p className={styles.hint}>
            Input / output price per 1M tokens, AI Gateway list prices as of
            October 2026.{" "}
            <a href={MODELS_URL} target="_blank" rel="noreferrer">
              All models ↗
            </a>
          </p>
        </Row>
        <Row label="Scoring">
          <div
            className={styles.segmented}
            role="radiogroup"
            aria-label="Scoring"
          >
            <label className={styles.segment}>
              <input
                type="radio"
                name="mode"
                checked={!auto}
                onChange={() => chooseMode("manual")}
              />
              Copy &amp; paste into any AI chat
            </label>
            <label
              className={[
                styles.segment,
                !settings.key ? styles.disabled : "",
              ].join(" ")}
            >
              <input
                type="radio"
                name="mode"
                checked={auto}
                disabled={!settings.key}
                onChange={() => chooseMode("auto")}
              />
              Automatic, with my key
            </label>
          </div>
          {!settings.key && (
            <p className={styles.hint}>
              Save a key above to turn on Automatic.
            </p>
          )}
        </Row>
      </div>
    </section>
  );
}

/**
 * One stored value: paste and save, or see it masked and remove it. `verify`
 * runs before saving and returns an error message to refuse the value.
 */
function StoredValue({
  name,
  label,
  placeholder,
  secret = true,
  saveLabel = "Save",
  verify,
}: {
  name: KeyName;
  label: string;
  placeholder: string;
  secret?: boolean;
  saveLabel?: string;
  verify?: (value: string) => Promise<string | null>;
}) {
  const [saved, setSaved] = useState(() => loadKey(name));
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const save = async () => {
    const value = draft.trim();
    if (!value) return;
    setBusy(true);
    setError(null);
    try {
      const problem = verify ? await verify(value) : null;
      if (problem) return setError(problem);
      saveKey(name, value);
      setSaved(value);
      setDraft("");
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  };

  if (saved)
    return (
      <div className={styles.saved}>
        <span className={styles.savedKey}>
          {secret ? maskKey(saved) : saved}
        </span>
        <Button
          size="sm"
          variant="ghost"
          aria-label={`Remove ${label}`}
          onClick={() => {
            saveKey(name, null);
            setSaved(null);
          }}
        >
          Remove
        </Button>
      </div>
    );

  return (
    <>
      <form
        className={styles.inline}
        onSubmit={(e) => {
          e.preventDefault();
          void save();
        }}
      >
        <label className={styles.fill}>
          <span className="sr-only">{label}</span>
          <input
            type={secret ? "password" : "text"}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={placeholder}
            autoComplete="off"
            spellCheck={false}
            className={styles.input}
          />
        </label>
        <Button
          size="sm"
          type="submit"
          variant={draft.trim() ? "primary" : "secondary"}
          disabled={!draft.trim() || busy}
        >
          {saveLabel}
        </Button>
      </form>
      {error && (
        <p className={styles.check} aria-live="polite">
          <span className={styles.checkError}>{error}</span>
        </p>
      )}
    </>
  );
}

function SpeechKeysSection() {
  return (
    <section
      id="speech-keys"
      className={styles.section}
      aria-labelledby="speech-title"
    >
      <header className={styles.sectionHead}>
        <h2 id="speech-title" className={styles.sectionTitle}>
          Speech keys
        </h2>
      </header>
      <div className={styles.panel}>
        <Row label="xAI (Grok)" icon={<MakerLogo maker="xai" />}>
          <StoredValue name="xai" label="xAI API key" placeholder="xai-…" />
          <p className={styles.hint}>
            Transcribes Listen and Repeat, Interview and Speaking Loop answers.{" "}
            <a href="https://console.x.ai" target="_blank" rel="noreferrer">
              Create a key ↗
            </a>
          </p>
        </Row>
        <Row label="Azure Speech" icon={<MakerLogo maker="azure" />}>
          <StoredValue
            name="azureKey"
            label="Azure Speech key"
            placeholder="Resource key"
          />
          <StoredValue
            name="azureRegion"
            label="Azure Speech region"
            placeholder="Region, e.g. eastus"
            secret={false}
          />
          <p className={styles.hint}>Pronunciation scores. Needs both.</p>
        </Row>
        <Row label="OpenAI" icon={<MakerLogo maker="openai" />}>
          <StoredValue
            name="openai"
            label="OpenAI API key"
            placeholder="sk-…"
          />
          <p className={styles.hint}>The live conversation partner.</p>
        </Row>
      </div>
    </section>
  );
}

function PremiumSection() {
  return (
    <section
      id="premium"
      className={styles.section}
      aria-labelledby="premium-title"
    >
      <header className={styles.sectionHead}>
        <h2 id="premium-title" className={styles.sectionTitle}>
          Premium
        </h2>
      </header>
      <div className={styles.panel}>
        <Row label="Plan">
          <p className={styles.hint}>
            $10 a month: every speaking feature works without keys of your own.
            Coming soon.
          </p>
        </Row>
        <Row label="Early access">
          <StoredValue
            name="accessCode"
            label="Early access code"
            placeholder="EA-…"
            saveLabel="Redeem"
            verify={async (code) =>
              (await checkAccessCode(code)) ? null : "That code isn't valid."
            }
          />
          <p className={styles.hint}>
            Have a code? Redeem it to use everything free during early access.
          </p>
        </Row>
      </div>
    </section>
  );
}

function DataSection() {
  const [includeAudio, setIncludeAudio] = useState(false);
  const [busy, setBusy] = useState(false);
  const importInputRef = useRef<HTMLInputElement>(null);
  const exportDialogRef = useRef<HTMLDialogElement>(null);

  const handleExport = async () => {
    exportDialogRef.current?.close();
    setBusy(true);
    try {
      const url = URL.createObjectURL(await exportBackup(includeAudio));
      const link = document.createElement("a");
      link.href = url;
      link.download = `english-test-backup-${new Date().toISOString().slice(0, 10)}.json`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 0);
    } catch (e) {
      toast.error("Export failed", {
        description: e instanceof Error ? e.message : String(e),
      });
    } finally {
      setBusy(false);
    }
  };

  const handleImport = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    const run = importBackup(file);
    toast.promise(run, {
      loading: "Importing…",
      success: (count) => `Imported ${count} attempt${count === 1 ? "" : "s"}`,
      error: (err) =>
        `Import failed: ${err instanceof Error ? err.message : String(err)}`,
    });
    // The toast reports the outcome; here we only release the buttons.
    await run.catch(() => undefined);
    setBusy(false);
  };

  return (
    <section id="data" className={styles.section} aria-labelledby="data-title">
      <header className={styles.sectionHead}>
        <h2 id="data-title" className={styles.sectionTitle}>
          Data
        </h2>
      </header>
      <div className={styles.panel}>
        <Row label="Backup">
          <p className={styles.hint}>
            Your history lives only in this browser. Export it to keep a copy or
            to move to another browser. Importing adds to what is here, so
            importing the same file twice is harmless.
          </p>
          <div className={styles.backupActions}>
            <Button
              variant="secondary"
              size="sm"
              className={styles.backupBtn}
              onClick={() => exportDialogRef.current?.showModal()}
              disabled={busy}
            >
              <PixelIcon
                name="exportTray"
                className={`${styles.backupIcon} ${styles.exportIcon}`}
              />
              Export
            </Button>
            <Button
              variant="secondary"
              size="sm"
              className={styles.backupBtn}
              onClick={() => importInputRef.current?.click()}
              disabled={busy}
            >
              <PixelIcon
                name="importTray"
                className={`${styles.backupIcon} ${styles.importIcon}`}
              />
              Import
            </Button>
            <input
              ref={importInputRef}
              type="file"
              accept="application/json,.json"
              hidden
              onChange={handleImport}
            />
          </div>
        </Row>
      </div>
      <dialog
        ref={exportDialogRef}
        className={dialogStyles.dialog}
        aria-labelledby="export-dialog-title"
      >
        <h2 id="export-dialog-title" className={dialogStyles.title}>
          Export backup
        </h2>
        <label className={`${styles.backupOption} ${dialogStyles.body}`}>
          <input
            type="checkbox"
            checked={includeAudio}
            onChange={(e) => setIncludeAudio(e.target.checked)}
          />
          Include speaking recordings (makes the file much larger)
        </label>
        <div className={dialogStyles.actions}>
          <Button size="sm" onClick={handleExport}>
            Export
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => exportDialogRef.current?.close()}
          >
            Cancel
          </Button>
        </div>
      </dialog>
    </section>
  );
}

/** The theme switch lives here now that the header carries only navigation. */
function AppearanceSection() {
  const { theme, setTheme } = useTheme();
  return (
    <section className={styles.section} aria-labelledby="appearance-title">
      <header className={styles.sectionHead}>
        <h2 id="appearance-title" className={styles.sectionTitle}>
          Appearance
        </h2>
      </header>
      <div className={styles.panel}>
        <Row label="Theme">
          <div
            className={styles.segmented}
            role="radiogroup"
            aria-label="Theme"
          >
            {(["light", "dark"] as const).map((t) => (
              <label key={t} className={styles.segment}>
                <input
                  type="radio"
                  name="theme"
                  checked={theme === t}
                  onChange={() => setTheme(t)}
                />
                {t === "light" ? "Light" : "Dark"}
              </label>
            ))}
          </div>
        </Row>
      </div>
    </section>
  );
}

export function SettingsPage() {
  return (
    <div className={`page-narrow ${styles.page}`}>
      <SectionHeader title="Settings" />
      <AiScoringSection />
      <SpeechKeysSection />
      <PremiumSection />
      <DataSection />
      <AppearanceSection />
      <p className={styles.legal}>
        Vercel, the Vercel logo and AI Gateway are trademarks of Vercel, Inc.
        Anthropic, Claude and the Anthropic logo are trademarks of Anthropic,
        PBC. OpenAI, ChatGPT, GPT and the OpenAI logo are trademarks of OpenAI.
        xAI, Grok and the xAI logo are trademarks of X.AI Corp. Microsoft, Azure
        and the Azure logo are trademarks of Microsoft Corporation. Logos
        identify each maker&rsquo;s models and keys only and imply no
        endorsement.
      </p>
    </div>
  );
}
