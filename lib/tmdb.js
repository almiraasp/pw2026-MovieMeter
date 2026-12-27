import dns from "node:dns";
import prisma from "@/lib/prisma";

try {
  dns.setDefaultResultOrder("ipv4first");
} catch {
  // Abaikan jika environment tidak mendukung
}

const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

// Pemetaan genre standar TMDB ke Bahasa Indonesia
export const DEFAULT_GENRES = [
  { id: 28, name: "Aksi" },
  { id: 12, name: "Petualangan" },
  { id: 16, name: "Animasi" },
  { id: 35, name: "Komedi" },
  { id: 80, name: "Kriminal" },
  { id: 18, name: "Drama" },
  { id: 14, name: "Fantasi" },
  { id: 27, name: "Horor" },
  { id: 10749, name: "Romansa" },
  { id: 878, name: "Fiksi Ilmiah" },
  { id: 53, name: "Thriller" },
];

const GENRE_MAP = Object.fromEntries(DEFAULT_GENRES.map((g) => [g.id, g.name]));

// Data cadangan bila TMDB_API_KEY belum diisi dan database masih kosong
const FALLBACK_CATALOG = [
  {
    id: "fb-1",
    tmdbId: 533535,
    title: "Avengers: Doomsday",
    synopsis:
      "Pertarungan semesta terbesar ketika ancaman baru dari Doctor Doom memaksa para pahlawan dari berbagai realitas bersatu kembali.",
    releaseYear: 2026,
    releaseDate: "18 Des 2026",
    durationText: "2j 30m",
    certification: "13+",
    rating: 9.4,
    votes: 1240,
    posterUrl: "/poster-fallback.svg",
    backdropUrl: "/poster-fallback.svg",
    genres: ["Aksi", "Fiksi Ilmiah", "Petualangan"],
    directors: ["Anthony Russo", "Joe Russo"],
    studios: ["Marvel Studios"],
    cast: ["Robert Downey Jr.", "Pedro Pascal", "Vanessa Kirby", "Chris Evans"],
    trailerKey: null,
    source: "tmdb-fallback",
  },
  {
    id: "fb-2",
    tmdbId: 157336,
    title: "Interstellar",
    synopsis:
      "Sekelompok penjelajah luar angkasa menempuh perjalanan melalui lubang cacing demi mencari planet baru bagi kelangsungan hidup umat manusia.",
    releaseYear: 2014,
    releaseDate: "07 Nov 2014",
    durationText: "2j 49m",
    certification: "13+",
    rating: 8.9,
    votes: 34200,
    posterUrl: "/poster-fallback.svg",
    backdropUrl: "/poster-fallback.svg",
    genres: ["Fiksi Ilmiah", "Drama", "Petualangan"],
    directors: ["Christopher Nolan"],
    studios: ["Paramount Pictures", "Syncopy"],
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
    trailerKey: "zSWdZVtXT7E",
    source: "tmdb-fallback",
  },
  {
    id: "fb-3",
    tmdbId: 155,
    title: "The Dark Knight",
    synopsis:
      "Batman menghadapi kekacauan terencana dari dalang kriminal cerdas bernama Joker yang menguji batas moralitas kota Gotham.",
    releaseYear: 2008,
    releaseDate: "18 Jul 2008",
    durationText: "2j 32m",
    certification: "13+",
    rating: 9.1,
    votes: 31800,
    posterUrl: "/poster-fallback.svg",
    backdropUrl: "/poster-fallback.svg",
    genres: ["Aksi", "Kriminal", "Drama"],
    directors: ["Christopher Nolan"],
    studios: ["Warner Bros.", "Legendary Pictures"],
    cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"],
    trailerKey: "EXeTwQWrcwY",
    source: "tmdb-fallback",
  },
  {
    id: "fb-4",
    tmdbId: 129,
    title: "Spirited Away",
    synopsis:
      "Chihiro terjebak di dunia roh misterius dan harus bekerja di pemandian milik penyihir Yubaba untuk menyelamatkan orang tuanya.",
    releaseYear: 2001,
    releaseDate: "20 Jul 2001",
    durationText: "2j 5m",
    certification: "SU",
    rating: 8.8,
    votes: 16500,
    posterUrl: "/poster-fallback.svg",
    backdropUrl: "/poster-fallback.svg",
    genres: ["Animasi", "Fantasi", "Petualangan"],
    directors: ["Hayao Miyazaki"],
    studios: ["Studio Ghibli"],
    cast: ["Rumi Hiiragi", "Miyu Irino", "Mari Natsuki"],
    trailerKey: "ByXuk9QqQkk",
    source: "tmdb-fallback",
  },
  {
    id: "fb-5",
    tmdbId: 496243,
    title: "Parasite",
    synopsis:
      "Keluarga kelas bawah menyusup satu per satu ke kehidupan keluarga kaya dengan identitas palsu hingga memicu tragedi tak terduga.",
    releaseYear: 2019,
    releaseDate: "30 Mei 2019",
    durationText: "2j 12m",
    certification: "17+",
    rating: 8.7,
    votes: 18400,
    posterUrl: "/poster-fallback.svg",
    backdropUrl: "/poster-fallback.svg",
    genres: ["Drama", "Thriller", "Komedi"],
    directors: ["Bong Joon-ho"],
    studios: ["Barunson E&A"],
    cast: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong"],
    trailerKey: "5xH0HfJHsaY",
    source: "tmdb-fallback",
  },
  {
    id: "fb-6",
    tmdbId: 693134,
    title: "Dune: Part Two",
    synopsis:
      "Paul Atreides bergabung dengan bangsa Fremen untuk membalas dendam atas kehancuran keluarganya dan mencegah masa depan kelam Arrakis.",
    releaseYear: 2024,
    releaseDate: "01 Mar 2024",
    durationText: "2j 46m",
    certification: "13+",
    rating: 8.6,
    votes: 9200,
    posterUrl: "/poster-fallback.svg",
    backdropUrl: "/poster-fallback.svg",
    genres: ["Fiksi Ilmiah", "Petualangan", "Aksi"],
    directors: ["Denis Villeneuve"],
    studios: ["Legendary Pictures", "Warner Bros."],
    cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson"],
    trailerKey: "Way9Dexny3w",
    source: "tmdb-fallback",
  },
  {
    id: "fb-7",
    tmdbId: 569094,
    title: "Spider-Man: Across the Spider-Verse",
    synopsis:
      "Miles Morales melintasi multisemesta dan bertemu tim pelindung Spider-People saat menghadapi ancaman yang mengancam seluruh realitas.",
    releaseYear: 2023,
    releaseDate: "02 Jun 2023",
    durationText: "2j 20m",
    certification: "SU",
    rating: 8.5,
    votes: 7800,
    posterUrl: "/poster-fallback.svg",
    backdropUrl: "/poster-fallback.svg",
    genres: ["Animasi", "Aksi", "Petualangan"],
    directors: ["Joaquim Dos Santos", "Kemp Powers"],
    studios: ["Sony Pictures Animation"],
    cast: ["Shameik Moore", "Hailee Steinfeld", "Oscar Isaac"],
    trailerKey: "cqGjhVJWtEg",
    source: "tmdb-fallback",
  },
  {
    id: "fb-8",
    tmdbId: 372058,
    title: "Your Name.",
    synopsis:
      "Dua remaja dari kota dan desa terpencil mendapati diri mereka saling bertukar tubuh secara misterius melalui mimpi.",
    releaseYear: 2016,
    releaseDate: "26 Agu 2016",
    durationText: "1j 46m",
    certification: "13+",
    rating: 8.5,
    votes: 11200,
    posterUrl: "/poster-fallback.svg",
    backdropUrl: "/poster-fallback.svg",
    genres: ["Animasi", "Romansa", "Drama"],
    directors: ["Makoto Shinkai"],
    studios: ["CoMix Wave Films"],
    cast: ["Ryunosuke Kamiki", "Mone Kamishiraishi"],
    trailerKey: "xU47nhruN-Q",
    source: "tmdb-fallback",
  },
  {
    id: "fb-9",
    tmdbId: 27205,
    title: "Inception",
    synopsis:
      "Pencuri ulung spesialis penyusupan alam bawah sadar mendapat tugas terakhir yang mustahil: menanamkan ide ke dalam pikiran target.",
    releaseYear: 2010,
    releaseDate: "16 Jul 2010",
    durationText: "2j 28m",
    certification: "13+",
    rating: 8.8,
    votes: 35600,
    posterUrl: "/poster-fallback.svg",
    backdropUrl: "/poster-fallback.svg",
    genres: ["Aksi", "Fiksi Ilmiah", "Thriller"],
    directors: ["Christopher Nolan"],
    studios: ["Warner Bros.", "Syncopy"],
    cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"],
    trailerKey: "YoHD9XEInc0",
    source: "tmdb-fallback",
  },
  {
    id: "fb-10",
    tmdbId: 120,
    title: "The Lord of the Rings",
    synopsis:
      "Persekutuan sembilan pengembara menempuh perjalanan berbahaya melintasi Middle-earth untuk menghancurkan Cincin Utama.",
    releaseYear: 2001,
    releaseDate: "19 Des 2001",
    durationText: "2j 58m",
    certification: "13+",
    rating: 8.9,
    votes: 24900,
    posterUrl: "/poster-fallback.svg",
    backdropUrl: "/poster-fallback.svg",
    genres: ["Fantasi", "Petualangan", "Aksi"],
    directors: ["Peter Jackson"],
    studios: ["New Line Cinema"],
    cast: ["Elijah Wood", "Ian McKellen", "Viggo Mortensen"],
    trailerKey: "V75dMMIW2B4",
    source: "tmdb-fallback",
  },
];

export function isTmdbConfigured() {
  return Boolean(process.env.TMDB_API_KEY && process.env.TMDB_API_KEY.trim());
}

async function fetchTmdb(endpoint, params = {}) {
  const apiKey = process.env.TMDB_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("TMDB_API_KEY belum dikonfigurasi");
  }

  const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
  const isBearer = apiKey.length > 40;

  if (!isBearer) {
    url.searchParams.set("api_key", apiKey);
  }
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== "") {
      url.searchParams.set(k, String(v));
    }
  }

  const headers = {
    Accept: "application/json",
    ...(isBearer ? { Authorization: `Bearer ${apiKey}` } : {}),
  };

  const res = await fetch(url.toString(), {
    headers,
    next: { revalidate: 300 },
    signal: AbortSignal.timeout(8000),
  });

  if (!res.ok) {
    throw new Error(`TMDB API error: ${res.status}`);
  }

  return res.json();
}

function formatDateId(dateString) {
  if (!dateString) return "Segera hadir";
  try {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return dateString;
  }
}

function formatDuration(minutes) {
  if (!minutes || minutes <= 0) return null;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}j`;
  return `${h}j ${m}m`;
}

function pickBestYoutubeTrailer(videos = []) {
  const yt = videos.filter((v) => v.site === "YouTube" && v.key);
  if (yt.length === 0) return null;
  return (
    yt.find((v) => v.type === "Trailer" && v.official) ||
    yt.find((v) => v.type === "Trailer") ||
    yt.find((v) => v.type === "Teaser") ||
    yt[0]
  )?.key || null;
}

function normalizeTmdbMovie(m, genreLookup = GENRE_MAP) {
  const year = m.release_date ? Number(m.release_date.slice(0, 4)) : null;
  const genreNames = Array.isArray(m.genre_ids)
    ? m.genre_ids.map((gid) => genreLookup[gid]).filter(Boolean)
    : Array.isArray(m.genres)
      ? m.genres.map((g) => g.name)
      : [];

  return {
    id: `tmdb-${m.id}`,
    tmdbId: m.id,
    title: m.title || m.original_title || "Tanpa Judul",
    synopsis: m.overview || "Sinopsis film belum tersedia dalam bahasa Indonesia.",
    releaseYear: year || 2026,
    releaseDate: formatDateId(m.release_date),
    rating: m.vote_average ? Number(m.vote_average.toFixed(1)) : 0,
    votes: m.vote_count || 0,
    posterUrl: m.poster_path ? `${TMDB_IMAGE_BASE}/w500${m.poster_path}` : "/poster-fallback.svg",
    backdropUrl: m.backdrop_path
      ? `${TMDB_IMAGE_BASE}/w1280${m.backdrop_path}`
      : m.poster_path
        ? `${TMDB_IMAGE_BASE}/w780${m.poster_path}`
        : "/poster-fallback.svg",
    genres: genreNames.length > 0 ? genreNames : ["Umum"],
    source: "tmdb",
  };
}

function normalizeLocalMovie(m) {
  const reviewCount = m.reviews?.length || 0;
  const avgRating =
    reviewCount > 0
      ? Number(
          (
            m.reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) /
            reviewCount
          ).toFixed(1)
        )
      : 8.5;

  return {
    id: String(m.id),
    tmdbId: m.tmdbId || null,
    title: m.title,
    synopsis: m.synopsis,
    releaseYear: m.releaseYear,
    releaseDate: `Tahun ${m.releaseYear}`,
    durationText: formatDuration(m.duration),
    certification: "13+",
    rating: avgRating,
    votes: reviewCount,
    duration: m.duration || null,
    directorName: m.director?.name || null,
    directors: m.director?.name ? [m.director.name] : [],
    studios: ["Katalog MOVIEMETER"],
    cast: [],
    posterUrl: m.posterUrl || "/poster-fallback.svg",
    backdropUrl: m.backdropUrl || m.posterUrl || "/poster-fallback.svg",
    genres: m.genres?.map((g) => g.genre?.name).filter(Boolean) || ["Umum"],
    source: "lokal",
  };
}

export async function getLocalMovies({ query = "", genre = "" } = {}) {
  try {
    const movies = await prisma.movie.findMany({
      where: {
        ...(query
          ? {
              title: {
                contains: query,
                mode: "insensitive",
              },
            }
          : {}),
        ...(genre && genre !== "Semua"
          ? {
              genres: {
                some: {
                  genre: {
                    name: {
                      equals: genre,
                      mode: "insensitive",
                    },
                  },
                },
              },
            }
          : {}),
      },
      include: {
        director: true,
        genres: { include: { genre: true } },
        reviews: { select: { rating: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return movies.map(normalizeLocalMovie);
  } catch {
    return [];
  }
}

export async function getTmdbGenres() {
  if (!isTmdbConfigured()) {
    return DEFAULT_GENRES;
  }

  try {
    const json = await fetchTmdb("/genre/movie/list", { language: "id-ID" });
    return json.genres?.length > 0 ? json.genres : DEFAULT_GENRES;
  } catch {
    return DEFAULT_GENRES;
  }
}

export async function getTmdbTrailerKey(tmdbId) {
  if (!tmdbId || !isTmdbConfigured()) return null;
  try {
    const enRes = await fetchTmdb(`/movie/${tmdbId}/videos`, { language: "en-US" });
    const keyEn = pickBestYoutubeTrailer(enRes.results || []);
    if (keyEn) return keyEn;

    const idRes = await fetchTmdb(`/movie/${tmdbId}/videos`, { language: "id-ID" });
    return pickBestYoutubeTrailer(idRes.results || []);
  } catch {
    return null;
  }
}

export async function getHomepageDiscoveryData() {
  const localMovies = await getLocalMovies();
  const tmdbReady = isTmdbConfigured();

  if (tmdbReady) {
    try {
      const [genreList, trendingRes, upcomingRes, popularRes, nowPlayingRes] =
        await Promise.all([
          getTmdbGenres(),
          fetchTmdb("/trending/movie/week", { language: "id-ID" }),
          fetchTmdb("/movie/upcoming", { language: "id-ID", page: 1 }),
          fetchTmdb("/movie/popular", { language: "id-ID", page: 1 }),
          fetchTmdb("/movie/now_playing", { language: "id-ID", page: 1 }),
        ]);

      const genreLookup = Object.fromEntries(genreList.map((g) => [g.id, g.name]));

      const heated = (trendingRes.results || [])
        .slice(0, 5)
        .map((m) => normalizeTmdbMovie(m, genreLookup));

      const upcoming = (upcomingRes.results || [])
        .slice(0, 3)
        .map((m) => normalizeTmdbMovie(m, genreLookup));

      const top10 = (popularRes.results || [])
        .slice(0, 10)
        .map((m) => normalizeTmdbMovie(m, genreLookup));

      const inTheaters = (nowPlayingRes.results || [])
        .slice(0, 10)
        .map((m) => normalizeTmdbMovie(m, genreLookup));

      // Muat trailer YouTube untuk film Populer dan peringkat #1
      const trailerTargets = [...heated, ...(top10[0] ? [top10[0]] : [])];
      const trailerKeys = await Promise.all(
        trailerTargets.map((m) => getTmdbTrailerKey(m.tmdbId))
      );

      heated.forEach((m, i) => {
        m.trailerKey = trailerKeys[i] || null;
      });
      if (top10[0]) {
        top10[0].trailerKey = trailerKeys[heated.length] || null;
      }

      return {
        tmdbConfigured: true,
        heated: heated.length > 0 ? heated : FALLBACK_CATALOG.slice(0, 4),
        upcoming: upcoming.length > 0 ? upcoming : FALLBACK_CATALOG.slice(4, 7),
        top10: top10.length > 0 ? top10 : FALLBACK_CATALOG,
        inTheaters: inTheaters.length > 0 ? inTheaters : FALLBACK_CATALOG.slice(0, 8),
        localCount: localMovies.length,
      };
    } catch {
      // Lanjut ke fallback lokal + katalog standar jika request TMDB gagal
    }
  }

  const combined = [...localMovies];
  for (const item of FALLBACK_CATALOG) {
    if (combined.length >= 10) break;
    if (!combined.some((m) => m.title.toLowerCase() === item.title.toLowerCase())) {
      combined.push(item);
    }
  }

  return {
    tmdbConfigured: false,
    heated: combined.slice(0, 5),
    upcoming: combined.slice(2, 5),
    top10: combined.slice(0, 10),
    inTheaters: combined.slice(0, 8),
    localCount: localMovies.length,
  };
}

export async function searchAndFilterCatalog({
  query = "",
  genre = "Semua",
  source = "all",
  sortBy = "populer",
  page = 1,
} = {}) {
  const q = query.trim();
  const g = genre.trim();
  const currentPage = Math.max(1, Math.min(500, Number(page) || 1));
  const tmdbReady = isTmdbConfigured();

  const [localMovies, genreList] = await Promise.all([
    source === "tmdb" ? Promise.resolve([]) : getLocalMovies({ query: q, genre: g }),
    getTmdbGenres(),
  ]);

  let tmdbMovies = [];
  let tmdbTotalPages = 1;
  let tmdbTotalResults = 0;

  if (tmdbReady && source !== "lokal") {
    try {
      const genreLookup = Object.fromEntries(genreList.map((item) => [item.id, item.name]));
      const matchedGenre = genreList.find(
        (item) => item.name.toLowerCase() === g.toLowerCase()
      );

      if (q) {
        const res = await fetchTmdb("/search/movie", {
          query: q,
          language: "id-ID",
          page: currentPage,
        });
        tmdbMovies = (res.results || []).map((m) => normalizeTmdbMovie(m, genreLookup));
        tmdbTotalPages = Math.max(1, Math.min(500, res.total_pages || 1));
        tmdbTotalResults = res.total_results || tmdbMovies.length;
        if (matchedGenre) {
          tmdbMovies = tmdbMovies.filter((m) =>
            m.genres.some((gn) => gn.toLowerCase() === matchedGenre.name.toLowerCase())
          );
        }
      } else if (matchedGenre || sortBy !== "populer") {
        const tmdbSortMap = {
          populer: "popularity.desc",
          rating_desc: "vote_average.desc",
          rating_asc: "vote_average.asc",
          tahun_desc: "primary_release_date.desc",
          tahun_asc: "primary_release_date.asc",
          judul_asc: "original_title.asc",
        };
        const res = await fetchTmdb("/discover/movie", {
          with_genres: matchedGenre ? matchedGenre.id : undefined,
          sort_by: tmdbSortMap[sortBy] || "popularity.desc",
          "vote_count.gte": sortBy.startsWith("rating") ? 100 : undefined,
          language: "id-ID",
          page: currentPage,
        });
        tmdbMovies = (res.results || []).map((m) => normalizeTmdbMovie(m, genreLookup));
        tmdbTotalPages = Math.max(1, Math.min(500, res.total_pages || 1));
        tmdbTotalResults = res.total_results || tmdbMovies.length;
      } else {
        const res = await fetchTmdb("/movie/popular", {
          language: "id-ID",
          page: currentPage,
        });
        tmdbMovies = (res.results || []).map((m) => normalizeTmdbMovie(m, genreLookup));
        tmdbTotalPages = Math.max(1, Math.min(500, res.total_pages || 1));
        tmdbTotalResults = res.total_results || tmdbMovies.length;
      }
    } catch {
      tmdbMovies = [];
    }
  } else if (!tmdbReady && source !== "lokal") {
    tmdbMovies = FALLBACK_CATALOG.filter((m) => {
      const matchQuery = !q || m.title.toLowerCase().includes(q.toLowerCase());
      const matchGenre =
        !g ||
        g === "Semua" ||
        m.genres.some((gn) => gn.toLowerCase() === g.toLowerCase());
      return matchQuery && matchGenre;
    });
  }

  let merged = currentPage === 1 || source === "lokal" || !tmdbReady ? [...localMovies] : [];
  for (const item of tmdbMovies) {
    if (!merged.some((m) => m.title.toLowerCase() === item.title.toLowerCase())) {
      merged.push(item);
    }
  }

  // Terapkan pengurutan pada daftar gabungan
  if (sortBy === "rating_desc") {
    merged.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  } else if (sortBy === "rating_asc") {
    merged.sort((a, b) => (a.rating || 0) - (b.rating || 0));
  } else if (sortBy === "tahun_desc") {
    merged.sort((a, b) => (b.releaseYear || 0) - (a.releaseYear || 0));
  } else if (sortBy === "tahun_asc") {
    merged.sort((a, b) => (a.releaseYear || 0) - (b.releaseYear || 0));
  } else if (sortBy === "judul_asc") {
    merged.sort((a, b) => a.title.localeCompare(b.title, "id"));
  }

  let totalPages = tmdbTotalPages;
  let totalResults = tmdbTotalResults || merged.length;

  if (source === "lokal" || !tmdbReady) {
    const perPage = 20;
    totalResults = merged.length;
    totalPages = Math.max(1, Math.ceil(totalResults / perPage));
    const safePage = Math.min(currentPage, totalPages);
    merged = merged.slice((safePage - 1) * perPage, safePage * perPage);
  }

  let localGenreNames = [];
  try {
    const dbGenres = await prisma.genre.findMany({ orderBy: { name: "asc" } });
    localGenreNames = dbGenres.map((item) => item.name);
  } catch {
    localGenreNames = [];
  }

  const allGenreNames = Array.from(
    new Set(["Semua", ...localGenreNames, ...genreList.map((item) => item.name)])
  );

  return {
    movies: merged,
    genres: allGenreNames,
    tmdbConfigured: tmdbReady,
    page: Math.min(currentPage, totalPages),
    totalPages,
    totalResults,
  };
}

export async function getMovieFullDetail(rawId) {
  const idStr = String(rawId || "").trim();
  if (!idStr) return null;

  // 1. Cek jika ID berasal dari data cadangan (fb-1..fb-10)
  if (idStr.startsWith("fb-")) {
    const fb = FALLBACK_CATALOG.find((item) => item.id === idStr);
    return fb || null;
  }

  // 2. Cek jika ID numerik lokal dari PostgreSQL Supabase
  if (/^\d+$/.test(idStr)) {
    try {
      const dbMovie = await prisma.movie.findUnique({
        where: { id: Number(idStr) },
        include: {
          director: true,
          genres: { include: { genre: true } },
          reviews: {
            include: { user: { select: { name: true } } },
            orderBy: { createdAt: "desc" },
          },
        },
      });

      if (dbMovie) {
        const normalized = normalizeLocalMovie(dbMovie);
        normalized.reviews = dbMovie.reviews.map((r) => ({
          id: r.id,
          userName: r.user?.name || "Pengguna",
          rating: r.rating,
          comment: r.comment,
          createdAt: formatDateId(r.createdAt),
        }));

        if (dbMovie.tmdbId && isTmdbConfigured()) {
          normalized.trailerKey = await getTmdbTrailerKey(dbMovie.tmdbId);
        }
        return normalized;
      }
    } catch {
      // Lanjut cek sebagai TMDB ID
    }
  }

  // 3. Ambil dari TMDB API (format `tmdb-12345` atau langsung angka tmdbId)
  const numericTmdbId = idStr.startsWith("tmdb-")
    ? idStr.replace("tmdb-", "")
    : idStr;

  if (!/^\d+$/.test(numericTmdbId)) {
    return null;
  }

  if (!isTmdbConfigured()) {
    return (
      FALLBACK_CATALOG.find((m) => String(m.tmdbId) === numericTmdbId) || null
    );
  }

  try {
    const [detailId, detailEn] = await Promise.all([
      fetchTmdb(`/movie/${numericTmdbId}`, {
        language: "id-ID",
        append_to_response: "credits,videos,release_dates",
      }),
      fetchTmdb(`/movie/${numericTmdbId}`, {
        language: "en-US",
        append_to_response: "videos",
      }).catch(() => null),
    ]);

    const directors = (detailId.credits?.crew || [])
      .filter((c) => c.job === "Director")
      .map((c) => c.name);

    const studios = (detailId.production_companies || [])
      .slice(0, 4)
      .map((c) => c.name);

    const cast = (detailId.credits?.cast || [])
      .slice(0, 6)
      .map((c) => c.name);

    const trailerKey =
      pickBestYoutubeTrailer(detailEn?.videos?.results || []) ||
      pickBestYoutubeTrailer(detailId.videos?.results || []);

    const synopsis =
      detailId.overview?.trim() ||
      detailEn?.overview?.trim() ||
      "Sinopsis film belum tersedia.";

    const certList = detailId.release_dates?.results || [];
    const idRelease =
      certList.find((r) => r.iso_3166_1 === "ID") ||
      certList.find((r) => r.iso_3166_1 === "US");
    const certification =
      idRelease?.release_dates?.find((d) => d.certification)?.certification ||
      "13+";

    return {
      id: `tmdb-${detailId.id}`,
      tmdbId: detailId.id,
      title: detailId.title || detailId.original_title,
      synopsis,
      releaseYear: detailId.release_date
        ? Number(detailId.release_date.slice(0, 4))
        : 2026,
      releaseDate: formatDateId(detailId.release_date),
      durationText: formatDuration(detailId.runtime) || "-",
      certification,
      rating: detailId.vote_average
        ? Number(detailId.vote_average.toFixed(1))
        : 0,
      votes: detailId.vote_count || 0,
      posterUrl: detailId.poster_path
        ? `${TMDB_IMAGE_BASE}/w500${detailId.poster_path}`
        : "/poster-fallback.svg",
      backdropUrl: detailId.backdrop_path
        ? `${TMDB_IMAGE_BASE}/w1280${detailId.backdrop_path}`
        : detailId.poster_path
          ? `${TMDB_IMAGE_BASE}/w780${detailId.poster_path}`
          : "/poster-fallback.svg",
      genres: (detailId.genres || []).map((g) => g.name),
      directors,
      studios,
      cast,
      trailerKey,
      reviews: [],
      source: "tmdb",
    };
  } catch {
    return (
      FALLBACK_CATALOG.find((m) => String(m.tmdbId) === numericTmdbId) || null
    );
  }
}
