import catalogJson from "@/data/wyoming-ecosystem.json";

export type WebsiteVerification = "repository" | "opened" | "state-publication" | "wikidata" | "directory-domain";
export type TacticStatus = "live" | "specified" | "fail-closed";
export type ArchitectureId =
  | "granicus-publisher"
  | "civicplus-agenda-center"
  | "civicplus-cms-page"
  | "clerk-file-index"
  | "pdf-packet-folder"
  | "clerk-html-page"
  | "county-site-unobserved"
  | "unobserved";

export type CatalogWebsite = { url: string; verification: WebsiteVerification; source: string };
export type CatalogEntity = { name: string; role: string; source: string; note?: string };
export type CatalogPosting = { url: string; label: string; observed: string };

export type CatalogMunicipality = {
  id: string;
  name: string;
  kind: "city" | "town";
  countyId: string;
  alsoCountyIds: string[];
  major: boolean;
  population: number | null;
  populationSource: string | null;
  phone: string | null;
  address: string;
  latitude: number;
  longitude: number;
  coordinateSource: string;
  website: CatalogWebsite | null;
  architectureId: ArchitectureId;
  tacticStatus: TacticStatus;
  posting: CatalogPosting | null;
  entities: CatalogEntity[];
  note: string | null;
  wamListed: boolean;
};

export type CatalogCounty = {
  id: string;
  name: string;
  fips: string;
  sameCode: string;
  seatId: string;
  clerk: { address: string; phone: string; website: CatalogWebsite; alternates: CatalogWebsite[] };
  commissionerNote: string | null;
  archiveNote: string | null;
  architectureId: "county-site-unobserved";
  tacticStatus: "fail-closed";
};

export type CountyOffice = { name: string; role: string; note?: string };

type CatalogFile = {
  captured: string;
  sources: Record<string, string>;
  countyOffices: CountyOffice[];
  counties: CatalogCounty[];
  municipalities: CatalogMunicipality[];
};

const catalog = catalogJson as CatalogFile;

export const ECOSYSTEM_CAPTURED = catalog.captured;
export const ECOSYSTEM_SOURCES = catalog.sources;
export const COUNTY_OFFICES = catalog.countyOffices;
export const COUNTIES: readonly CatalogCounty[] = catalog.counties;
export const MUNICIPALITIES: readonly CatalogMunicipality[] = catalog.municipalities;

export const COUNTY_BY_ID: Record<string, CatalogCounty> = Object.fromEntries(COUNTIES.map((county) => [county.id, county]));
export const PLACE_BY_ID: Record<string, CatalogMunicipality> = Object.fromEntries(MUNICIPALITIES.map((place) => [place.id, place]));

export type TacticId = "watch" | "hash" | "extract" | "evidence" | "draft" | "decouple" | "window" | "outcome";

export type TacticStep = {
  id: TacticId;
  name: string;
  cheyenne: string;
  here: string;
};

export type ArchitectureProfile = {
  id: ArchitectureId;
  name: string;
  summary: string;
  watcher: "live" | "specified" | "not-enabled";
};

export const ARCHITECTURES: readonly ArchitectureProfile[] = [
  {
    id: "granicus-publisher",
    name: "Granicus ViewPublisher",
    summary: "Meetings are published in an events table, with an agenda, minutes, and video for each meeting.",
    watcher: "live",
  },
  {
    id: "civicplus-agenda-center",
    name: "CivicPlus Agenda Center",
    summary: "Agendas and minutes are published in category listings, newest first.",
    watcher: "specified",
  },
  {
    id: "civicplus-cms-page",
    name: "CivicPlus CMS page",
    summary: "Agendas are published on a page of the government’s own website rather than in a dedicated agenda system.",
    watcher: "specified",
  },
  {
    id: "clerk-file-index",
    name: "Clerk file index",
    summary: "Packets and agendas are listed by date on the clerk’s pages, sometimes on more than one page.",
    watcher: "specified",
  },
  {
    id: "pdf-packet-folder",
    name: "PDF packet folder",
    summary: "The public record for each meeting is a published packet file. A vendor mentioned inside a packet is not the publisher.",
    watcher: "specified",
  },
  {
    id: "clerk-html-page",
    name: "Clerk HTML page",
    summary: "The clerk maintains the agenda listing directly on the government’s website.",
    watcher: "specified",
  },
  {
    id: "county-site-unobserved",
    name: "County site, meetings unobserved",
    summary: "The clerk’s website is published. This catalog records the clerk’s contact and site; commission meeting publications are the county’s own record.",
    watcher: "not-enabled",
  },
  {
    id: "unobserved",
    name: "No posting surface observed",
    summary: "No public posting site was confirmed for this government. The directory entry records its contact information. Absence of a portal is not absence of a meeting.",
    watcher: "not-enabled",
  },
];

const ARCHITECTURE_BY_ID: Record<ArchitectureId, ArchitectureProfile> = Object.fromEntries(
  ARCHITECTURES.map((item) => [item.id, item]),
) as Record<ArchitectureId, ArchitectureProfile>;

const CHEYENNE: Record<TacticId, { name: string; cheyenne: string }> = {
  watch: {
    name: "The posting surface",
    cheyenne: "Every government in this catalog publishes its meetings in its own way. This catalog records where those publications live.",
  },
  hash: {
    name: "The record itself",
    cheyenne: "A meeting is identified by what the body published — its date, its agenda, and its minutes — not by the decoration of the page around them.",
  },
  extract: {
    name: "Reading the packet",
    cheyenne: "Agenda packets are read as published. A document that cannot be read is noted as unread, never treated as empty.",
  },
  evidence: {
    name: "Quote or drop",
    cheyenne: "Statements in this catalog quote the public record. Anything that cannot be quoted from a published document is left out.",
  },
  draft: {
    name: "Writing to an office",
    cheyenne: "Contact details in this catalog are the addresses and numbers the governments themselves publish.",
  },
  decouple: {
    name: "Working notes and the public catalog",
    cheyenne: "This site publishes a curated catalog. Material that has not been reviewed does not appear here.",
  },
  window: {
    name: "Naming the publisher",
    cheyenne: "Every document here is credited to the government that published it, with a direct link to the original.",
  },
  outcome: {
    name: "An agenda is not a decision",
    cheyenne: "Posted items stay proposals until minutes or adopted text say otherwise. Second reading is not enactment.",
  },
};

const DELTAS: Record<ArchitectureId, Record<TacticId, string>> = {
  "granicus-publisher": {
    watch: "Meetings appear in a published events table, with agenda and video links for each meeting.",
    hash: "Meetings appear in a published events table, with agenda and video links for each meeting.",
    extract: "Meetings appear in a published events table, with agenda and video links for each meeting.",
    evidence: "Meetings appear in a published events table, with agenda and video links for each meeting.",
    draft: "Meetings appear in a published events table, with agenda and video links for each meeting.",
    decouple: "Meetings appear in a published events table, with agenda and video links for each meeting.",
    window: "Meetings appear in a published events table, with agenda and video links for each meeting.",
    outcome: "Meetings appear in a published events table, with agenda and video links for each meeting.",
  },
  "civicplus-agenda-center": {
    watch: "Agendas and minutes appear in category listings published by the government.",
    hash: "Agendas and minutes appear in category listings published by the government.",
    extract: "Agendas and minutes appear in category listings published by the government.",
    evidence: "Agendas and minutes appear in category listings published by the government.",
    draft: "Agendas and minutes appear in category listings published by the government.",
    decouple: "Agendas and minutes appear in category listings published by the government.",
    window: "Agendas and minutes appear in category listings published by the government.",
    outcome: "Agendas and minutes appear in category listings published by the government.",
  },
  "civicplus-cms-page": {
    watch: "Agendas appear on a page of the government’s own website.",
    hash: "Agendas appear on a page of the government’s own website.",
    extract: "Agendas appear on a page of the government’s own website.",
    evidence: "Agendas appear on a page of the government’s own website.",
    draft: "Agendas appear on a page of the government’s own website.",
    decouple: "Agendas appear on a page of the government’s own website.",
    window: "Agendas appear on a page of the government’s own website.",
    outcome: "Agendas appear on a page of the government’s own website.",
  },
  "clerk-file-index": {
    watch: "Packets and agendas are listed by date on the clerk’s published pages.",
    hash: "Packets and agendas are listed by date on the clerk’s published pages.",
    extract: "Packets and agendas are listed by date on the clerk’s published pages.",
    evidence: "Packets and agendas are listed by date on the clerk’s published pages.",
    draft: "Packets and agendas are listed by date on the clerk’s published pages.",
    decouple: "Packets and agendas are listed by date on the clerk’s published pages.",
    window: "Packets and agendas are listed by date on the clerk’s published pages.",
    outcome: "Packets and agendas are listed by date on the clerk’s published pages.",
  },
  "pdf-packet-folder": {
    watch: "Each meeting’s public record is a published packet file.",
    hash: "Each meeting’s public record is a published packet file.",
    extract: "Each meeting’s public record is a published packet file.",
    evidence: "Each meeting’s public record is a published packet file.",
    draft: "Each meeting’s public record is a published packet file.",
    decouple: "Each meeting’s public record is a published packet file.",
    window: "Each meeting’s public record is a published packet file.",
    outcome: "Each meeting’s public record is a published packet file.",
  },
  "clerk-html-page": {
    watch: "The clerk publishes the agenda listing directly on the website.",
    hash: "The clerk publishes the agenda listing directly on the website.",
    extract: "The clerk publishes the agenda listing directly on the website.",
    evidence: "The clerk publishes the agenda listing directly on the website.",
    draft: "The clerk publishes the agenda listing directly on the website.",
    decouple: "The clerk publishes the agenda listing directly on the website.",
    window: "The clerk publishes the agenda listing directly on the website.",
    outcome: "The clerk publishes the agenda listing directly on the website.",
  },
  "county-site-unobserved": {
    watch: "The clerk’s site is the county’s published door. Commission publications remain the county’s own record.",
    hash: "The clerk’s site is the county’s published door. Commission publications remain the county’s own record.",
    extract: "The clerk’s site is the county’s published door. Commission publications remain the county’s own record.",
    evidence: "The clerk’s site is the county’s published door. Commission publications remain the county’s own record.",
    draft: "The clerk’s site is the county’s published door. Commission publications remain the county’s own record.",
    decouple: "The clerk’s site is the county’s published door. Commission publications remain the county’s own record.",
    window: "The clerk’s site is the county’s published door. Commission publications remain the county’s own record.",
    outcome: "The clerk’s site is the county’s published door. Commission publications remain the county’s own record.",
  },
  "unobserved": {
    watch: "No public posting site was confirmed. The entry records contact information only.",
    hash: "No public posting site was confirmed. The entry records contact information only.",
    extract: "No public posting site was confirmed. The entry records contact information only.",
    evidence: "No public posting site was confirmed. The entry records contact information only.",
    draft: "No public posting site was confirmed. The entry records contact information only.",
    decouple: "No public posting site was confirmed. The entry records contact information only.",
    window: "No public posting site was confirmed. The entry records contact information only.",
    outcome: "No public posting site was confirmed. The entry records contact information only.",
  },
};

export function architectureById(id: ArchitectureId): ArchitectureProfile {
  return ARCHITECTURE_BY_ID[id];
}

export function countyById(id: string): CatalogCounty | undefined {
  return COUNTY_BY_ID[id];
}

export function placeById(id: string): CatalogMunicipality | undefined {
  return PLACE_BY_ID[id];
}

export function placesInCounty(countyId: string): CatalogMunicipality[] {
  return MUNICIPALITIES.filter((place) => place.countyId === countyId || place.alsoCountyIds.includes(countyId))
    .slice()
    .sort((a, b) => (b.population ?? -1) - (a.population ?? -1) || a.name.localeCompare(b.name));
}

export function seatOf(county: CatalogCounty): CatalogMunicipality | undefined {
  return PLACE_BY_ID[county.seatId];
}

export function tacticMirror(architectureId: ArchitectureId): TacticStep[] {
  const deltas = DELTAS[architectureId];
  return (Object.keys(CHEYENNE) as TacticId[]).map((id) => ({
    id,
    name: CHEYENNE[id].name,
    cheyenne: CHEYENNE[id].cheyenne,
    here: deltas[id],
  }));
}

export function verificationLabel(verification: WebsiteVerification): string {
  switch (verification) {
    case "opened":
      return "Homepage or agenda page opened";
    case "repository":
      return "Already cited in this repository";
    case "state-publication":
      return "Printed in a state publication";
    case "wikidata":
      return "Wikidata / Wikipedia official-website statement";
    case "directory-domain":
      return "Directory domain · homepage not opened";
    default:
      return verification;
  }
}

export function statusLabel(status: TacticStatus): string {
  switch (status) {
    case "live":
      return "Catalog record";
    case "specified":
      return "Catalog record";
    case "fail-closed":
      return "Catalog record";
    default:
      return status;
  }
}

export type ListedEntity = CatalogEntity & { basis: "observed" | "model" };

export function placeEntities(place: CatalogMunicipality): ListedEntity[] {
  const governing = place.kind === "city" ? "City Council" : "Town Council";
  const observed = place.entities.map((item) => ({ ...item, basis: "observed" as const }));
  const names = new Set(observed.map((item) => item.name));
  const model: ListedEntity[] = [];
  if (!names.has(governing)) {
    model.push({
      name: governing,
      role: "governing-body",
      basis: "model",
      source: "Catalog model for every Wyoming " + place.kind + ". Members and seat count are not stated.",
      note: "Listed because this catalog treats every incorporated place as having a governing body. It is not a claim about who sits on it.",
    });
  }
  if (!names.has("Mayor")) {
    model.push({
      name: "Mayor",
      role: "elected-office",
      basis: "model",
      source: "Catalog model. The officeholder is not named.",
      note: "Included so the municipal office is not omitted. This is not a roster and not a term calendar.",
    });
  }
  return [...observed, ...model];
}

export function countyEntities(county: CatalogCounty): ListedEntity[] {
  return COUNTY_OFFICES.map((office) => ({
    ...office,
    basis: office.name === "Board of County Commissioners" && county.commissionerNote ? "observed" as const : "model" as const,
    source: office.name === "Board of County Commissioners" && county.commissionerNote
      ? county.clerk.website.url
      : ECOSYSTEM_SOURCES.commissionerHandbook,
    note: office.name === "Board of County Commissioners" && county.commissionerNote
      ? [office.note, county.commissionerNote].filter(Boolean).join(" ")
      : office.note,
  }));
}

export function populationLabel(place: CatalogMunicipality): string {
  if (place.population == null) return "Not published here";
  return place.population.toLocaleString("en-US");
}

export function placeNarrative(place: CatalogMunicipality): string[] {
  const county = COUNTY_BY_ID[place.countyId];
  const seat = county.seatId === place.id;
  const also = place.alsoCountyIds.map((id) => COUNTY_BY_ID[id]?.name).filter(Boolean);
  const kind = place.kind === "city" ? "a city" : "a town";
  const where = also.length
    ? `${place.name} is ${kind} in ${county.name} County, and it is also in ${also.join(" and ")} County.`
    : `${place.name} is ${kind} in ${county.name} County${seat ? ", and it is the county seat" : ""}.`;
  const people = place.population == null
    ? "No population figure is published in this catalog."
    : `The WAM 2026 directory prints ${place.population.toLocaleString("en-US")} for ${place.name}. That is a directory figure, not a new estimate.`;
  const contact = place.phone
    ? `Directory phone ${place.phone}. Address on file: ${place.address}.`
    : `Address on file: ${place.address}.`;
  const site = place.website
    ? `Public site candidate: ${place.website.url} (${verificationLabel(place.website.verification)}).`
    : "No public website is confirmed. A free-mail clerk address, where the directory had one, is not turned into a URL.";
  const arch = ARCHITECTURE_BY_ID[place.architectureId];
  const mirror = `Posting format recorded in this catalog: ${arch.name}.`;
  const split = seat
    ? `The municipal government and ${county.name} County are different publishers. County clerk contact: ${county.clerk.address}. County site: ${county.clerk.website.url}.`
    : `${county.name} County’s own site is ${county.clerk.website.url}. A posting there is not a ${place.name} posting.`;
  const lines = [where, `${people} ${contact}`, site, mirror, split];
  if (place.note) lines.push(place.note);
  if (!place.wamListed) lines.push("This town was not in the WAM HTML directory retrieved for this catalog. It is included from Census and Wikipedia incorporation, and that gap is labeled rather than smoothed over.");
  return lines;
}

export function countyNarrative(county: CatalogCounty): string[] {
  const seat = PLACE_BY_ID[county.seatId];
  const places = placesInCounty(county.id);
  const lines = [
    `${county.name} County is one of 23 Wyoming counties. Its seat is ${seat?.name ?? county.seatId}. The county government is not the government of ${seat?.name ?? "the seat"}.`,
    `County clerk, as printed by WYDOT: ${county.clerk.address}. Phone ${county.clerk.phone}. Site ${county.clerk.website.url}.`,
    county.clerk.alternates.length
      ? `Other hosts have been published for this county: ${county.clerk.alternates.map((item) => item.url).join(", ")}. They are alternates, not a second government.`
      : "No alternate county host was recorded in this catalog.",
    `${places.length} incorporated ${places.length === 1 ? "municipality is" : "municipalities are"} plotted in this county. Each publishes in its own way. This catalog records the clerk’s published site for the county.`,
  ];
  if (county.commissionerNote) lines.push(county.commissionerNote);
  if (county.archiveNote) lines.push(county.archiveNote);
  return lines;
}

export type EcosystemStats = {
  counties: number;
  municipalities: number;
  cities: number;
  towns: number;
  major: number;
  live: number;
  specified: number;
  failClosed: number;
  withWebsite: number;
  directoryDomainOnly: number;
  noWebsite: number;
  hostDriftCounties: number;
};

export function ecosystemStats(): EcosystemStats {
  const places = MUNICIPALITIES;
  return {
    counties: COUNTIES.length,
    municipalities: places.length,
    cities: places.filter((place) => place.kind === "city").length,
    towns: places.filter((place) => place.kind === "town").length,
    major: places.filter((place) => place.major).length,
    live: places.filter((place) => place.tacticStatus === "live").length,
    specified: places.filter((place) => place.tacticStatus === "specified").length,
    failClosed: places.filter((place) => place.tacticStatus === "fail-closed").length + COUNTIES.length,
    withWebsite: places.filter((place) => place.website).length + COUNTIES.length,
    directoryDomainOnly: places.filter((place) => place.website?.verification === "directory-domain").length,
    noWebsite: places.filter((place) => !place.website).length,
    hostDriftCounties: COUNTIES.filter((county) => county.clerk.alternates.length > 0).length,
  };
}

export function ecosystemRoutes(): string[] {
  return [
    "hub/wyoming/",
    "hub/wyoming/architecture/",
    "hub/wyoming/entities/",
    ...COUNTIES.map((county) => `hub/wyoming/counties/${county.id}/`),
    ...MUNICIPALITIES.map((place) => `hub/wyoming/places/${place.id}/`),
  ];
}

export const OUT_OF_SCOPE = [
  "School boards, fire districts, hospital districts, cemetery districts, conservation districts, and weed-and-pest districts are local governments. They are not city councils or county commissions, so they are not enumerated here.",
  "Joint powers boards are included only when this project already named one. Sweetwater Combined Communications is a dispatch board in the scanner desk, not a city council.",
  "The Eastern Shoshone Tribe and the Northern Arapaho Tribe are sovereign. Fremont County overlaps the Wind River Reservation. Tribal councils are not mirrored as county commissions.",
  "State agencies — the Legislature, WYDOT, the Weather Service — stay publishers on the Cheyenne hub. They are not municipal ecosystems.",
] as const;
