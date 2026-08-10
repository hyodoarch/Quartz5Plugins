import type { QuartzComponentConstructor } from "@quartz-community/types";
import RecentNotesComponent from "./components/RecentNotes";
import type { RecentNotesOptions } from "./components/RecentNotes";

export const RecentNotes: QuartzComponentConstructor<
  Partial<RecentNotesOptions>
> = RecentNotesComponent;

export {
  filterListedPages,
  isTagPageSlug,
  isFolderPageSlug,
  resolveDefaultDateType,
  withResolvedDateType,
} from "./components/RecentNotes";

export type { RecentNotesOptions } from "./components/RecentNotes";

export type {
  QuartzComponent,
  QuartzComponentProps,
  StringResource,
} from "@quartz-community/types";
