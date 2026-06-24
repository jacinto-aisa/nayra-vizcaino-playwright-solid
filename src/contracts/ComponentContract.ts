export interface ComponentContract {
  isPresent(): Promise<boolean>;
  expectVisibleIfPresent(): Promise<void>;
}
