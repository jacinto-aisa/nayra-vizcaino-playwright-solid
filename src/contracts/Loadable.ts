export interface Loadable {
  goto(path?: string): Promise<void>;
  expectLoaded(): Promise<void>;
}
