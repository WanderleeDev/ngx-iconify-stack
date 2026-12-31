export interface NgAddOptions {
  project?: string;
  /** Whether to generate the AI agent skill (defaults to true when undefined). */
  installSkill?: boolean;
  /**
   * Icon delivery mode (defaults to 'cdn' when undefined).
   * 'autohost': scan + offline subset + @iconify-json/* deps + prebuild wiring +
   * `provideIconifyStack({ offlineCollections: iconSubset })`.
   * 'cdn': `provideIconifyStack()` only — no subset, no prebuild wiring, no icon-set deps.
   */
  mode?: 'autohost' | 'cdn';
}
