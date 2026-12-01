import type { SiteKey } from "@/lib/sites";
import type { SiteContent } from "./types";
import { group } from "./group";
import { labs } from "./labs";
import { shop } from "./shop";
import { studio } from "./studio";
import { books } from "./books";

export const CONTENT: Record<SiteKey, SiteContent> = { group, labs, shop, studio, books };
