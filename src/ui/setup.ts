import { LANGS, LANG_NAMES, T, getLang } from "./strings";
import type { DiceCount } from "../domain/types";
import { versionBadgeAttrs } from "./version-badge";

// Versioleima: Vite `define` syöttää nämä build-aikana (ks. vite.config.ts).
declare const __APP_VERSION__: string;
declare const __BUILD_DATE__: string;

// Kapea näyttö = sama raja kuin CSS:n portrait-breakpoint. Puhelimessa 6 noppaa
// ahtautuu (noppatarjotin rivittyy, kortti korkeampi), joten oletetaan 5 noppaa.
const narrowScreen = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(max-width: 560px)").matches;

// Nimet ovat pelaajan kirjoittamia, joten ne escapetaan ennen innerHTML:ää.
const esc = (s: string): string =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// <sj-setup>: aloitusnäyttö. Yksinpeli: valitaan noppamäärä (5/6) ja nimi.
// Emittoi "start" detaililla { diceCount, names } (names on aina yhden mittainen).
// Domain säilyy monipelikykyisenä (GameState hyväksyy N pelaajaa) tulevaa
// verkko-moninpeliä varten, mutta paikallinen UI ajaa aina yhtä pelaajaa.
// Nimi valitaan valikosta jos laitteella on pelattu (Tommin toive 8.10.2026), muuten
// kirjoitetaan. Valikon viimeinen valinta "Uusi nimi…" tuo tekstikentän.
export class Setup extends HTMLElement {
  private diceCount: DiceCount = narrowScreen() ? 5 : 6;
  private playerName = "";
  /** Nimet joilla laitteella on pelattu (app lukee keskiarvoista). */
  private known: string[] = [];
  /** "Uusi nimi…" valittu: tekstikenttä näkyy valikon alla. */
  private typingNew = false;

  /** Edellisen pelin valinnat esitäyttöön (app lataa localStoragesta). */
  set defaults(d: { names: string[]; diceCount?: DiceCount } | null) {
    if (!d || d.names.length === 0) return;
    this.playerName = d.names[0] ?? "";
    if (d.diceCount !== undefined) this.diceCount = d.diceCount;
    if (this.isConnected) this.render();
  }

  /** Laitteella pelanneet nimet valikkoon. */
  set knownNames(names: string[]) {
    this.known = names;
    if (this.isConnected) this.render();
  }

  /** Valikon nimet: pelanneet ja viimeksi pelannut, vaikka keskiarvot olisi tyhjennetty. */
  private menuNames(): string[] {
    const last = this.playerName.trim();
    return last && !this.typingNew && !this.known.includes(last)
      ? [...this.known, last].sort((a, b) => a.localeCompare(b, "fi"))
      : this.known;
  }

  private nameField(): string {
    const input = `<input type="text" maxlength="14" data-name aria-label="${T.nameLabel}" placeholder="${T.playerName(
      1,
    )}" value="${esc(this.playerName)}" />`;
    const names = this.menuNames();
    if (names.length === 0) return input;
    const selected = this.typingNew ? "" : this.playerName.trim();
    const options = names
      .map((n) => `<option value="${esc(n)}"${n === selected ? " selected" : ""}>${esc(n)}</option>`)
      .join("");
    // Tyhjä arvo on uusi nimi: tallennettu nimi ei voi olla tyhjä (record ohittaa sen).
    const select = `<select data-name-select aria-label="${T.nameLabel}">${options}<option value=""${
      this.typingNew ? " selected" : ""
    }>${T.newName}</option></select>`;
    return this.typingNew ? select + input : select;
  }

  connectedCallback(): void {
    this.render();
  }

  private nameOrDefault(): string {
    return this.playerName.trim() || T.playerName(1);
  }

  private render(): void {
    const diceChoice = ([5, 6] as DiceCount[])
      .map(
        (n) =>
          `<button class="choice${this.diceCount === n ? " selected" : ""}" data-dice="${n}">${
            n === 5 ? T.fiveDice : T.sixDice
          }</button>`,
      )
      .join("");

    // Kielivalinta myös aloitusnäytöllä: asetusten ratas on vasta pelinäkymässä, ja
    // vieraskielinen pelaaja ei pääse sinne ymmärtämättä aloitusnäyttöä. Nimet ovat
    // kielten omia (LANG_NAMES), nykyinen kieli ei ole linkki.
    const langLinks = LANGS.map((l) =>
      l === getLang()
        ? `<span class="current" aria-current="true">${LANG_NAMES[l]}</span>`
        : `<button type="button" class="linklike" data-lang="${l}">${LANG_NAMES[l]}</button>`,
    ).join(" · ");

    const badge = versionBadgeAttrs();
    this.innerHTML = `
      <div class="setup">
        <div class="setup-head">
          <h1>${T.title}</h1>
          <button class="icon-btn" data-act="scores" title="${T.highscores}" aria-label="${T.highscores}">🏆</button>
        </div>
        <p class="tagline">${T.tagline}</p>
        <fieldset>
          <legend>${T.diceCount}</legend>
          <div class="choice-row">${diceChoice}</div>
          ${narrowScreen() ? `<p class="field-hint">${T.diceHintMobile}</p>` : ""}
        </fieldset>
        <fieldset>
          <legend>${T.nameLabel}</legend>
          <div class="names">${this.nameField()}</div>
        </fieldset>
        <button class="primary start">${T.start}</button>
        <p class="setup-version"><button type="button" class="linklike${badge.cls}" style="${badge.style}" data-act="changelog" title="${T.changelog}">${T.version(__APP_VERSION__, __BUILD_DATE__)}</button></p>
        <p class="setup-lang">${langLinks}</p>
      </div>`;

    this.querySelectorAll<HTMLButtonElement>("[data-dice]").forEach((b) =>
      b.addEventListener("click", () => {
        this.diceCount = Number(b.dataset.dice) as DiceCount;
        this.render();
      }),
    );
    this.querySelector<HTMLInputElement>("[data-name]")?.addEventListener("input", (e) => {
      this.playerName = (e.target as HTMLInputElement).value;
    });
    this.querySelector<HTMLSelectElement>("[data-name-select]")?.addEventListener("change", (e) => {
      const value = (e.target as HTMLSelectElement).value;
      this.typingNew = value === "";
      this.playerName = value;
      this.render();
      if (this.typingNew) this.querySelector<HTMLInputElement>("[data-name]")?.focus();
    });
    this.querySelectorAll<HTMLButtonElement>("[data-lang]").forEach((b) =>
      b.addEventListener("click", () => {
        this.dispatchEvent(new CustomEvent("set-lang", { bubbles: true, detail: { lang: b.dataset.lang } }));
      }),
    );
    this.querySelector('[data-act="scores"]')!.addEventListener("click", () => {
      this.dispatchEvent(new CustomEvent("open-highscores", { bubbles: true }));
    });
    this.querySelector('[data-act="changelog"]')!.addEventListener("click", () => {
      this.dispatchEvent(new CustomEvent("open-changelog", { bubbles: true }));
    });
    this.querySelector(".start")!.addEventListener("click", () => {
      this.dispatchEvent(
        new CustomEvent("start", {
          bubbles: true,
          detail: { diceCount: this.diceCount, names: [this.nameOrDefault()] },
        }),
      );
    });
  }
}

customElements.define("sj-setup", Setup);
