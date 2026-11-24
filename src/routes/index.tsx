import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownWideNarrow,
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Heart,
  ImagePlus,
  Menu,
  MessageCircle,
  Palette,
  Pencil,
  Plus,
  Search,
  Send,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { toast } from "sonner";

import braidPortrait from "@/assets/sketchvault/braid-portrait.webp";
import catMonstera from "@/assets/sketchvault/cat-and-monstera.webp";
import foxFerns from "@/assets/sketchvault/fox-in-ferns.webp";
import harborWash from "@/assets/sketchvault/harbor-wash.webp";
import hummingbirdBloom from "@/assets/sketchvault/hummingbird-bloom.webp";
import lemonStudy from "@/assets/sketchvault/lemon-study.webp";
import peonyStudy from "@/assets/sketchvault/peony-study.webp";
import studioMorning from "@/assets/sketchvault/studio-morning.webp";
import sunsetStreet from "@/assets/sketchvault/sunset-street.webp";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type Medium = "Pencil Sketch" | "Charcoal" | "Watercolor" | "Digital Art" | "Ink & Doodle";
type MediumFilter = Medium | "All";
type SortOrder = "popular" | "newest";
type FeedbackNote = { author: string; text: string };

type Artwork = {
  id: string;
  title: string;
  artist: string;
  medium: Medium;
  likes: number;
  liked: boolean;
  notes: FeedbackNote[];
  image: string;
  description: string;
  artistBio: string;
  postedLabel: string;
  createdAt: number;
};

const mediums: Medium[] = ["Pencil Sketch", "Charcoal", "Watercolor", "Digital Art", "Ink & Doodle"];

const initialArtworks: Artwork[] = [
  {
    id: "quiet-look",
    title: "The Quiet Look",
    artist: "Amara Collins",
    medium: "Pencil Sketch",
    likes: 182,
    liked: false,
    notes: [
      { author: "Mira S.", text: "The softness in her expression is beautiful." },
      { author: "Eli P.", text: "Those pencil textures are incredible." },
    ],
    image: braidPortrait,
    description: "A slow study in light and expression, drawn over a handful of quiet mornings with a favorite graphite pencil.",
    artistBio: "Amara finds the little stories hiding in everyday expressions.",
    postedLabel: "2 days ago",
    createdAt: 9,
  },
  {
    id: "fox-fern-light",
    title: "Fox in Fern Light",
    artist: "Theo Bennett",
    medium: "Charcoal",
    likes: 147,
    liked: false,
    notes: [{ author: "Jo L.", text: "Feels like a secret moment in the forest." }],
    image: foxFerns,
    description: "A curled-up fox tucked into a bed of ferns, made with soft charcoal and a tiny touch of warm pastel.",
    artistBio: "Theo makes wildlife studies from woodland walks and old field notes.",
    postedLabel: "4 days ago",
    createdAt: 8,
  },
  {
    id: "sunday-lemons",
    title: "Sunday Lemons",
    artist: "Lucia Park",
    medium: "Watercolor",
    likes: 236,
    liked: false,
    notes: [
      { author: "Nadia R.", text: "Instantly brightened my day." },
      { author: "Sam W.", text: "The blue and yellow together!" },
    ],
    image: lemonStudy,
    description: "A sunlit kitchen still life with lemon leaves, a favorite cobalt bowl, and plenty of happy watercolor blooms.",
    artistBio: "Lucia paints from the market table and whatever is in season.",
    postedLabel: "Yesterday",
    createdAt: 7,
  },
  {
    id: "hummingbird-bloom",
    title: "A Pause in the Garden",
    artist: "Nora Lee",
    medium: "Ink & Doodle",
    likes: 198,
    liked: false,
    notes: [{ author: "Tess A.", text: "I love spotting all the little flowers." }],
    image: hummingbirdBloom,
    description: "Fine ink lines, little pops of color, and a hummingbird taking a very brief pause among the blooms.",
    artistBio: "Nora fills sketchbooks with birds, wildflowers, and tiny observations.",
    postedLabel: "3 days ago",
    createdAt: 6,
  },
  {
    id: "marigold-row",
    title: "Afterglow on Marigold Row",
    artist: "Milo Rivera",
    medium: "Digital Art",
    likes: 279,
    liked: false,
    notes: [
      { author: "Bea M.", text: "I want to walk right down this street." },
      { author: "Kiran D.", text: "That evening light is everything." },
    ],
    image: sunsetStreet,
    description: "A little street after a long summer day, painted in warm window light and big coral skies.",
    artistBio: "Milo draws places that feel like a fond memory, real or imagined.",
    postedLabel: "Today",
    createdAt: 5,
  },
  {
    id: "peony-eight",
    title: "Peony No. 8",
    artist: "Elise Chen",
    medium: "Pencil Sketch",
    likes: 311,
    liked: false,
    notes: [
      { author: "Ruth G.", text: "Every petal feels so delicate." },
      { author: "Owen T.", text: "Such lovely colors for pencil." },
    ],
    image: peonyStudy,
    description: "A colored-pencil botanical study made slowly, petal by petal, from a peony in the studio window.",
    artistBio: "Elise keeps a growing collection of flowers in her sketchbook.",
    postedLabel: "Yesterday",
    createdAt: 4,
  },
  {
    id: "plant-thief",
    title: "The Plant Thief",
    artist: "Jules Moreno",
    medium: "Ink & Doodle",
    likes: 166,
    liked: false,
    notes: [{ author: "May V.", text: "That little face peeking out is perfect." }],
    image: catMonstera,
    description: "A mischievous cat, a very large monstera, and the plant pot that is definitely not a hiding place.",
    artistBio: "Jules sketches the funny things their cat does between naps.",
    postedLabel: "5 days ago",
    createdAt: 3,
  },
  {
    id: "little-blue-harbor",
    title: "Little Blue Harbor",
    artist: "Sana Mir",
    medium: "Watercolor",
    likes: 224,
    liked: false,
    notes: [{ author: "Leah F.", text: "The water looks like it is moving." }],
    image: harborWash,
    description: "A watercolor postcard from a harbor that exists mostly in memory: quiet boats, tiled roofs, bright water.",
    artistBio: "Sana collects travel memories in paint, one small wash at a time.",
    postedLabel: "6 days ago",
    createdAt: 2,
  },
  {
    id: "studio-morning",
    title: "Studio Morning",
    artist: "Rhea Patel",
    medium: "Pencil Sketch",
    likes: 204,
    liked: false,
    notes: [{ author: "Drew K.", text: "The pencil texture makes this feel so cozy." }],
    image: studioMorning,
    description: "A quiet cup of coffee, a fresh page, and a sprig of eucalyptus before the day gets busy.",
    artistBio: "Rhea loves drawing the small rituals that make a day feel like yours.",
    postedLabel: "1 week ago",
    createdAt: 1,
  },
];

const mediumBadgeClasses: Record<Medium, string> = {
  "Pencil Sketch": "border-coral/25 bg-coral/10 text-coral",
  Charcoal: "border-border bg-muted text-muted-foreground",
  Watercolor: "border-teal/25 bg-teal/10 text-teal",
  "Digital Art": "border-violet/25 bg-violet/10 text-violet",
  "Ink & Doodle": "border-sunshine/35 bg-sunshine/20 text-foreground",
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SketchVault — a gallery for the joy of making" },
      {
        name: "description",
        content: "Explore pencil sketches, watercolor studies, ink doodles, and digital art from a friendly community of makers.",
      },
      { property: "og:title", content: "SketchVault — a gallery for the joy of making" },
      {
        property: "og:description",
        content: "Discover colorful sketchbook work, meet the artists, and leave a little appreciation note.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SketchVault,
});

function SketchVault() {
  const [artworks, setArtworks] = useState(initialArtworks);
  const [searchQuery, setSearchQuery] = useState("");
  const [mediumFilter, setMediumFilter] = useState<MediumFilter>("All");
  const [sortOrder, setSortOrder] = useState<SortOrder>("popular");
  const [selectedArtworkId, setSelectedArtworkId] = useState<string | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [feedbackAuthor, setFeedbackAuthor] = useState("");
  const [feedbackText, setFeedbackText] = useState("");
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadArtist, setUploadArtist] = useState("");
  const [uploadMedium, setUploadMedium] = useState<Medium>("Pencil Sketch");
  const [uploadDescription, setUploadDescription] = useState("");
  const [uploadNotes, setUploadNotes] = useState("");
  const [uploadImageUrl, setUploadImageUrl] = useState("");
  const [uploadImageFile, setUploadImageFile] = useState("");
  const [uploadPresetId, setUploadPresetId] = useState("");
  const [uploadError, setUploadError] = useState("");

  const selectedArtwork = artworks.find((work) => work.id === selectedArtworkId) ?? null;
  const uploadPreview =
    uploadImageFile ||
    uploadImageUrl.trim() ||
    artworks.find((work) => work.id === uploadPresetId)?.image ||
    "";

  const filteredArtworks = useMemo(() => {
    const search = searchQuery.trim().toLowerCase();
    return artworks
      .filter((work) => mediumFilter === "All" || work.medium === mediumFilter)
      .filter((work) => !search || work.title.toLowerCase().includes(search) || work.artist.toLowerCase().includes(search))
      .sort((first, second) =>
        sortOrder === "popular" ? second.likes - first.likes : second.createdAt - first.createdAt,
      );
  }, [artworks, mediumFilter, searchQuery, sortOrder]);

  const totalLikes = artworks.reduce((sum, work) => sum + work.likes, 0);
  const totalNotes = artworks.reduce((sum, work) => sum + work.notes.length, 0);

  function scrollToGallery() {
    document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
  }

  function chooseMedium(medium: MediumFilter) {
    setMediumFilter(medium);
    setMobileMenuOpen(false);
    scrollToGallery();
  }

  function toggleLike(workId: string) {
    setArtworks((current) =>
      current.map((work) =>
        work.id === workId
          ? { ...work, liked: !work.liked, likes: work.likes + (work.liked ? -1 : 1) }
          : work,
      ),
    );
  }

  function addFeedback(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedArtworkId || !feedbackText.trim()) return;
    const newNote = { author: feedbackAuthor.trim() || "A fellow maker", text: feedbackText.trim() };
    setArtworks((current) =>
      current.map((work) =>
        work.id === selectedArtworkId ? { ...work, notes: [newNote, ...work.notes] } : work,
      ),
    );
    setFeedbackAuthor("");
    setFeedbackText("");
    toast.success("Your appreciation note was added.");
  }

  function resetUploadForm() {
    setUploadTitle("");
    setUploadArtist("");
    setUploadMedium("Pencil Sketch");
    setUploadDescription("");
    setUploadNotes("");
    setUploadImageUrl("");
    setUploadImageFile("");
    setUploadPresetId("");
    setUploadError("");
  }

  function submitArtwork(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!uploadPreview) {
      setUploadError("Add an image link, choose a sample, or upload a picture.");
      return;
    }
    const createdAt = Date.now();
    const newArtwork: Artwork = {
      id: `new-${createdAt}`,
      title: uploadTitle.trim(),
      artist: uploadArtist.trim(),
      medium: uploadMedium,
      likes: 0,
      liked: false,
      notes: uploadNotes.trim() ? [{ author: uploadArtist.trim(), text: uploadNotes.trim() }] : [],
      image: uploadPreview,
      description: uploadDescription.trim() || "A fresh addition to the SketchVault community.",
      artistBio: `${uploadArtist.trim()} is sharing a new piece with the SketchVault community.`,
      postedLabel: "Just now",
      createdAt,
    };
    setArtworks((current) => [newArtwork, ...current]);
    setMediumFilter("All");
    setSortOrder("newest");
    setSearchQuery("");
    setUploadOpen(false);
    resetUploadForm();
    toast.success("Your sketch is in the gallery.");
    scrollToGallery();
  }

  function handleUploadImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setUploadError("Choose an image file to continue.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setUploadImageFile(reader.result);
        setUploadImageUrl("");
        setUploadPresetId("");
        setUploadError("");
      }
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-background pb-20 text-foreground md:pb-0">
      <header className="relative z-20 border-b border-border/70 bg-card">
        <div className="mx-auto flex min-h-[76px] max-w-7xl items-center gap-3 px-4 sm:px-7">
          <a href="#top" className="flex shrink-0 items-center gap-2.5" aria-label="SketchVault home">
            <span className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
              <Palette className="size-5" aria-hidden="true" />
            </span>
            <span className="font-display text-xl font-semibold leading-none">SketchVault</span>
          </a>

          <nav className="ml-3 hidden items-center gap-1 lg:flex" aria-label="Gallery shortcuts">
            <Button variant="ghost" size="sm" onClick={() => chooseMedium("All")}>Discover</Button>
            <Button variant="ghost" size="sm" onClick={() => chooseMedium("Pencil Sketch")}>Sketches</Button>
            <Button variant="ghost" size="sm" onClick={() => chooseMedium("Watercolor")}>Watercolor</Button>
          </nav>

          <div className="ml-auto hidden w-full max-w-[260px] md:block">
            <label className="relative block">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.currentTarget.value)}
                placeholder="Find a sketch or artist"
                aria-label="Search artworks by title or artist"
                className="h-10 rounded-md bg-background pl-9"
              />
            </label>
          </div>

          <Button onClick={() => setUploadOpen(true)} className="ml-auto shrink-0 rounded-md px-3 sm:px-4 md:ml-3" aria-label="Upload sketch">
            <Plus className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Upload sketch</span>
            <span className="sm:hidden">Upload</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0 lg:hidden"
            aria-label={mobileMenuOpen ? "Close category menu" : "Open category menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>

        {mobileSearchOpen && (
          <div className="border-t border-border/70 px-4 py-3 md:hidden">
            <label className="relative block">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                autoFocus
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.currentTarget.value)}
                placeholder="Find a sketch or artist"
                aria-label="Search artworks by title or artist"
                className="h-10 bg-background pl-9"
              />
            </label>
          </div>
        )}

        {mobileMenuOpen && (
          <div className="border-t border-border/70 bg-background px-4 py-3 lg:hidden">
            <p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">Browse by medium</p>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={() => chooseMedium("All")}>All work</Button>
              {mediums.map((medium) => (
                <Button key={medium} variant="outline" size="sm" onClick={() => chooseMedium(medium)}>{medium}</Button>
              ))}
            </div>
          </div>
        )}
      </header>

      <main id="top">
        <section className="border-b border-border/60 bg-secondary">
          <div className="mx-auto grid max-w-7xl gap-7 px-5 py-8 sm:px-8 sm:py-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-12 lg:py-12">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm">
                <Sparkles className="size-3.5 text-violet" aria-hidden="true" /> A little corner for makers
              </div>
              <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-[1.06] sm:text-5xl">
                Good art starts with <span className="text-primary">one line.</span>
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
                Find your next favorite sketch, meet the hands behind it, and leave a little love.
              </p>
              <Button onClick={scrollToGallery} className="mt-5 rounded-md">
                Explore the gallery <ArrowRight className="size-4" aria-hidden="true" />
              </Button>

              <div className="mt-7 grid max-w-lg grid-cols-3 border-t border-foreground/10 pt-4">
                <div>
                  <p className="font-display text-2xl font-semibold">{String(artworks.length).padStart(2, "0")}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">Sketches</p>
                </div>
                <div className="border-l border-foreground/10 pl-4">
                  <p className="font-display text-2xl font-semibold">{mediums.length}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">Art mediums</p>
                </div>
                <div className="border-l border-foreground/10 pl-4">
                  <p className="font-display text-2xl font-semibold">{totalLikes.toLocaleString()}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">Community likes</p>
                </div>
              </div>
            </div>

            <figure className="relative hidden overflow-hidden rounded-lg bg-card shadow-md sm:block lg:ml-auto lg:w-full lg:max-w-[510px]">
              <img
                src={sunsetStreet}
                alt="Colorful sunset over a quiet neighborhood, painted in warm coral and teal"
                className="aspect-[1.7/1] w-full object-cover"
              />
              <figcaption className="absolute bottom-3 left-3 flex items-center gap-2 rounded-md bg-card/95 px-3 py-2 shadow-sm backdrop-blur-sm">
                <span className="flex size-8 items-center justify-center rounded-full bg-violet/10 text-violet">
                  <Pencil className="size-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs font-semibold">Afterglow on Marigold Row</span>
                  <span className="block text-[11px] text-muted-foreground">Milo Rivera · Digital art</span>
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="gallery" className="mx-auto max-w-7xl scroll-mt-6 px-4 py-8 sm:px-7 sm:py-10">
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="flex items-center gap-2 text-sm font-semibold text-coral">
                  <Compass className="size-4" aria-hidden="true" /> The community gallery
                </p>
                <h2 className="mt-1 font-display text-3xl font-semibold">Pieces worth a closer look</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {searchQuery || mediumFilter !== "All"
                    ? `${filteredArtworks.length} ${filteredArtworks.length === 1 ? "piece" : "pieces"} found`
                    : "Fresh color, pencil marks, and kind words from the community."}
                </p>
              </div>
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <ArrowDownWideNarrow className="size-4 text-muted-foreground" aria-hidden="true" />
                <span className="sr-only">Sort gallery</span>
                <Select value={sortOrder} onValueChange={(value) => setSortOrder(value as SortOrder)}>
                  <SelectTrigger className="h-9 w-[154px] bg-card" aria-label="Sort artworks">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popular">Most liked</SelectItem>
                    <SelectItem value="newest">Newest first</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="-mx-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
              <div className="flex w-max gap-2" role="group" aria-label="Filter artworks by medium">
                {(["All", ...mediums] as MediumFilter[]).map((medium) => {
                  const active = mediumFilter === medium;
                  return (
                    <Button
                      key={medium}
                      size="sm"
                      variant={active ? "default" : "outline"}
                      className="rounded-full px-4"
                      aria-pressed={active}
                      onClick={() => setMediumFilter(medium)}
                    >
                      {medium === "All" ? "All artwork" : medium}
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>

          {filteredArtworks.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredArtworks.map((work, index) => (
                <article key={work.id} className="group overflow-hidden rounded-lg border border-border/80 bg-card shadow-sm transition-shadow duration-300 hover:shadow-md">
                  <Button
                    variant="ghost"
                    onClick={() => setSelectedArtworkId(work.id)}
                    className="group/art relative block h-auto w-full rounded-none p-0 text-left hover:bg-transparent"
                    aria-label={`View ${work.title} by ${work.artist}`}
                  >
                    <span className="block aspect-[4/3] overflow-hidden bg-muted">
                      <img
                        src={work.image}
                        alt={work.title}
                        loading={index > 3 ? "lazy" : "eager"}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover/art:scale-[1.035]"
                      />
                    </span>
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-card/95 px-2.5 py-1 text-xs font-medium text-foreground shadow-sm">
                      <MessageCircle className="size-3.5 text-violet" aria-hidden="true" /> {work.notes.length}
                    </span>
                  </Button>

                  <div className="p-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Button
                          variant="ghost"
                          onClick={() => setSelectedArtworkId(work.id)}
                          className="h-auto max-w-full justify-start p-0 text-left font-display text-lg font-semibold leading-snug hover:bg-transparent hover:text-primary"
                        >
                          <span className="truncate">{work.title}</span>
                        </Button>
                        <p className="mt-1 truncate text-sm text-muted-foreground">by {work.artist}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="-mr-1 -mt-1 shrink-0 rounded-full text-muted-foreground hover:text-coral"
                        aria-label={`${work.liked ? "Unlike" : "Like"} ${work.title}`}
                        aria-pressed={work.liked}
                        onClick={() => toggleLike(work.id)}
                      >
                        <Heart className={`size-[18px] ${work.liked ? "fill-current text-coral" : ""}`} />
                      </Button>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-border/70 pt-3">
                      <Badge variant="outline" className={`max-w-[70%] truncate rounded-full px-2.5 py-1 text-[11px] font-semibold ${mediumBadgeClasses[work.medium]}`}>
                        {work.medium}
                      </Badge>
                      <span className="flex shrink-0 items-center gap-1 text-xs font-medium text-muted-foreground">
                        <Heart className="size-3.5 text-coral" aria-hidden="true" /> {work.likes.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-7 flex flex-col items-center border-y border-border/70 py-16 text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-foreground">
                <Search className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold">No sketches found just yet</h3>
              <p className="mt-1 max-w-sm text-sm text-muted-foreground">Try another artist, title, or medium and see what turns up.</p>
              <Button variant="outline" className="mt-4" onClick={() => { setSearchQuery(""); setMediumFilter("All"); }}>
                Clear filters
              </Button>
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-border/70 bg-card">
        <div className="mx-auto grid max-w-7xl gap-7 px-5 py-8 sm:grid-cols-[1.2fr_1fr_auto] sm:items-center sm:px-7">
          <div>
            <a href="#top" className="inline-flex items-center gap-2 font-display text-lg font-semibold">
              <Palette className="size-5 text-primary" aria-hidden="true" /> SketchVault
            </a>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">A cheerful home for sketches, small experiments, and the people who make them.</p>
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">Browse a medium</p>
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              {mediums.map((medium) => (
                <Button key={medium} variant="link" size="sm" onClick={() => chooseMedium(medium)} className="h-auto p-0 text-xs text-foreground">
                  {medium}
                </Button>
              ))}
            </div>
          </div>
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-background px-3 py-2 text-xs font-medium text-muted-foreground">
            <BookOpen className="size-4 text-violet" aria-hidden="true" /> SketchVault Community Showcase
          </div>
        </div>
        <div className="border-t border-border/70 py-3 text-center text-xs text-muted-foreground">
          Made for the joy of making · {totalNotes} appreciation notes shared
        </div>
      </footer>

      <nav aria-label="Quick gallery navigation" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-border bg-card/95 px-2 py-2 shadow-[0_-4px_16px_-12px_var(--foreground)] backdrop-blur md:hidden">
        <Button variant="ghost" className="h-auto flex-col gap-1 py-1.5 text-[10px]" onClick={() => chooseMedium("All")}>
          <Compass className="size-4" aria-hidden="true" /> Gallery
        </Button>
        <Button variant="ghost" className="h-auto flex-col gap-1 py-1.5 text-[10px]" onClick={() => chooseMedium("Pencil Sketch")}>
          <Pencil className="size-4" aria-hidden="true" /> Sketches
        </Button>
        <Button
          variant="ghost"
          className="h-auto flex-col gap-1 py-1.5 text-[10px]"
          onClick={() => { setMobileSearchOpen((open) => !open); window.scrollTo({ top: 0, behavior: "smooth" }); }}
        >
          <Search className="size-4" aria-hidden="true" /> Search
        </Button>
        <Button variant="ghost" className="h-auto flex-col gap-1 py-1.5 text-[10px] text-coral" onClick={() => setUploadOpen(true)}>
          <Upload className="size-4" aria-hidden="true" /> Upload
        </Button>
      </nav>

      <Dialog
        open={Boolean(selectedArtwork)}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedArtworkId(null);
            setFeedbackAuthor("");
            setFeedbackText("");
          }
        }}
      >
        <DialogContent className="max-h-[92vh] max-w-5xl overflow-y-auto p-0 sm:rounded-lg">
          {selectedArtwork && (
            <div className="grid md:grid-cols-2">
              <div className="min-h-[260px] bg-muted md:min-h-full">
                <img src={selectedArtwork.image} alt={selectedArtwork.title} className="h-full max-h-[45vh] w-full object-cover md:max-h-[82vh]" />
              </div>
              <div className="p-5 sm:p-7">
                <DialogHeader className="text-left">
                  <Badge variant="outline" className={`mb-3 w-fit rounded-full ${mediumBadgeClasses[selectedArtwork.medium]}`}>
                    {selectedArtwork.medium}
                  </Badge>
                  <DialogTitle className="font-display text-3xl leading-tight">{selectedArtwork.title}</DialogTitle>
                  <DialogDescription className="text-sm">
                    by <span className="font-medium text-foreground">{selectedArtwork.artist}</span> · {selectedArtwork.postedLabel}
                  </DialogDescription>
                </DialogHeader>

                <p className="mt-5 text-sm leading-6 text-muted-foreground">{selectedArtwork.description}</p>
                <div className="mt-4 flex items-center gap-3 rounded-md bg-secondary/70 p-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-violet/15 font-display text-sm font-semibold text-violet">
                    {selectedArtwork.artist.split(" ").map((part) => part[0]).join("")}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{selectedArtwork.artist}</p>
                    <p className="text-xs text-muted-foreground">{selectedArtwork.artistBio}</p>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 border-b border-border pb-5">
                  <Button variant={selectedArtwork.liked ? "default" : "outline"} size="sm" onClick={() => toggleLike(selectedArtwork.id)}>
                    <Heart className={`size-4 ${selectedArtwork.liked ? "fill-current" : ""}`} />
                    {selectedArtwork.liked ? "Loved" : "Appreciate"} · {selectedArtwork.likes.toLocaleString()}
                  </Button>
                  <span className="text-xs text-muted-foreground">
                    {selectedArtwork.notes.length} appreciation {selectedArtwork.notes.length === 1 ? "note" : "notes"}
                  </span>
                </div>

                <section className="mt-5" aria-labelledby="appreciation-title">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <h3 id="appreciation-title" className="font-display text-xl font-semibold">Appreciation notes</h3>
                    <MessageCircle className="size-4 text-violet" aria-hidden="true" />
                  </div>
                  <form onSubmit={addFeedback} className="space-y-2.5">
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-[0.8fr_1.2fr]">
                      <Input value={feedbackAuthor} onChange={(event) => setFeedbackAuthor(event.currentTarget.value)} placeholder="Your name (optional)" aria-label="Your name" maxLength={40} />
                      <Input value={feedbackText} onChange={(event) => setFeedbackText(event.currentTarget.value)} placeholder="Leave a kind note…" aria-label="Appreciation note" maxLength={240} required />
                    </div>
                    <div className="flex justify-end">
                      <Button type="submit" size="sm" disabled={!feedbackText.trim()}>
                        <Send className="size-3.5" aria-hidden="true" /> Share a note
                      </Button>
                    </div>
                  </form>
                  <div className="mt-4 max-h-48 space-y-3 overflow-y-auto pr-1">
                    {selectedArtwork.notes.map((note, index) => (
                      <div key={`${note.author}-${index}`} className="border-l-2 border-sunshine pl-3">
                        <p className="text-xs font-semibold">{note.author}</p>
                        <p className="mt-0.5 text-sm leading-5 text-muted-foreground">{note.text}</p>
                      </div>
                    ))}
                    {selectedArtwork.notes.length === 0 && <p className="text-sm text-muted-foreground">Be the first to leave a little love.</p>}
                  </div>
                </section>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog
        open={uploadOpen}
        onOpenChange={(open) => {
          setUploadOpen(open);
          if (!open) resetUploadForm();
        }}
      >
        <DialogContent className="max-h-[92vh] max-w-2xl overflow-y-auto sm:rounded-lg">
          <DialogHeader className="text-left">
            <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <ImagePlus className="size-5" aria-hidden="true" />
            </div>
            <DialogTitle className="font-display text-2xl">Add a sketch to the vault</DialogTitle>
            <DialogDescription>Share a piece and give the community a little context.</DialogDescription>
          </DialogHeader>

          <form onSubmit={submitArtwork} className="mt-2 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="upload-title">Artwork title</Label>
                <Input id="upload-title" value={uploadTitle} onChange={(event) => setUploadTitle(event.currentTarget.value)} placeholder="A little blue morning" maxLength={70} required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="upload-artist">Artist name</Label>
                <Input id="upload-artist" value={uploadArtist} onChange={(event) => setUploadArtist(event.currentTarget.value)} placeholder="Your name" maxLength={50} required />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="upload-medium">Art medium</Label>
              <Select value={uploadMedium} onValueChange={(value) => setUploadMedium(value as Medium)}>
                <SelectTrigger id="upload-medium" aria-label="Choose art medium"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {mediums.map((medium) => <SelectItem key={medium} value={medium}>{medium}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <Label htmlFor="upload-image-url">Artwork image</Label>
                {uploadPreview && (
                  <Button type="button" variant="ghost" size="sm" className="h-7 px-2 text-xs" onClick={() => { setUploadImageUrl(""); setUploadImageFile(""); setUploadPresetId(""); }}>
                    <X className="size-3.5" aria-hidden="true" /> Clear image
                  </Button>
                )}
              </div>
              <Input
                id="upload-image-url"
                type="url"
                value={uploadImageUrl}
                onChange={(event) => { setUploadImageUrl(event.currentTarget.value); setUploadImageFile(""); setUploadPresetId(""); setUploadError(""); }}
                placeholder="Paste an image link"
              />
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-input bg-background px-3 py-2 text-sm font-medium transition-colors hover:bg-accent">
                  <Upload className="size-4" aria-hidden="true" /> Choose a file
                  <Input type="file" accept="image/*" onChange={handleUploadImage} className="sr-only" aria-label="Upload image file" />
                </label>
                <span className="text-xs text-muted-foreground">or pick a sample</span>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1" aria-label="Sample artwork picker">
                {initialArtworks.slice(0, 6).map((work) => (
                  <Button
                    key={work.id}
                    type="button"
                    variant="ghost"
                    className={`h-14 w-14 shrink-0 rounded-md border-2 p-0 ${uploadPresetId === work.id ? "border-primary" : "border-transparent"}`}
                    aria-label={`Choose sample artwork: ${work.title}`}
                    aria-pressed={uploadPresetId === work.id}
                    onClick={() => { setUploadPresetId(work.id); setUploadImageUrl(""); setUploadImageFile(""); setUploadError(""); }}
                  >
                    <img src={work.image} alt="" className="size-full rounded-sm object-cover" />
                  </Button>
                ))}
              </div>
              {uploadPreview && (
                <div className="flex items-center gap-3 rounded-md border border-border bg-muted/40 p-2.5">
                  <img src={uploadPreview} alt="Artwork preview" className="size-16 rounded-md object-cover" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium">Image preview</p>
                    <p className="text-xs text-muted-foreground">Your artwork will appear in the gallery.</p>
                  </div>
                  <Check className="ml-auto size-4 shrink-0 text-teal" aria-hidden="true" />
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="upload-description">Description</Label>
              <Textarea id="upload-description" value={uploadDescription} onChange={(event) => setUploadDescription(event.currentTarget.value)} placeholder="What inspired this piece?" rows={3} maxLength={400} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="upload-notes">Notes</Label>
              <Input id="upload-notes" value={uploadNotes} onChange={(event) => setUploadNotes(event.currentTarget.value)} placeholder="A note you'd like to share with it" maxLength={180} />
            </div>
            {uploadError && <p role="alert" className="text-sm font-medium text-destructive">{uploadError}</p>}
            <div className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
              <Button type="button" variant="outline" onClick={() => setUploadOpen(false)}>Cancel</Button>
              <Button type="submit"><Plus className="size-4" aria-hidden="true" /> Add to gallery</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
