import type { LinkDescriptor } from '../core/NavigationCrawler';

export interface Discoverable {
  discoverInternalLinks(limit?: number): Promise<LinkDescriptor[]>;
}
