import type { Wish } from "@/types/wedding";

export interface WishInput {
  name: string;
  message: string;
}

export type WishErrors = Partial<Record<keyof WishInput, string>>;

export const WISH_LIMITS = {
  nameMin: 2,
  nameMax: 50,
  messageMin: 5,
  messageMax: 500,
} as const;

/** Client-side validation with Khmer error messages. */
export function validateWish(input: WishInput): WishErrors {
  const errors: WishErrors = {};
  const name = input.name.trim();
  const message = input.message.trim();

  if (!name) errors.name = "សូមបញ្ចូលឈ្មោះរបស់លោកអ្នក";
  else if (name.length < WISH_LIMITS.nameMin) errors.name = "ឈ្មោះខ្លីពេក";
  else if (name.length > WISH_LIMITS.nameMax)
    errors.name = `ឈ្មោះមិនអាចលើសពី ${WISH_LIMITS.nameMax} តួអក្សរ`;

  if (!message) errors.message = "សូមសរសេរពាក្យជូនពរ";
  else if (message.length < WISH_LIMITS.messageMin) errors.message = "ពាក្យជូនពរខ្លីពេក";
  else if (message.length > WISH_LIMITS.messageMax)
    errors.message = `ពាក្យជូនពរមិនអាចលើសពី ${WISH_LIMITS.messageMax} តួអក្សរ`;

  return errors;
}

/**
 * Storage abstraction for wishes. The UI only talks to this interface,
 * so connecting a backend means providing another implementation
 * (e.g. one that calls `fetch("/api/wishes")`) and exporting it as
 * `wishesRepository` below.
 */
export interface WishesRepository {
  list(): Promise<Wish[]>;
  create(input: WishInput): Promise<Wish>;
}

const STORAGE_KEY = "wedding-wishes";

function readStored(): Wish[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as Wish[]) : [];
  } catch {
    return [];
  }
}

/** Demonstration repository: persists wishes in the guest's browser. */
export const localWishesRepository: WishesRepository = {
  async list() {
    return readStored();
  },
  async create(input) {
    const wish: Wish = {
      id: typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.round(Math.random() * 1e6)}`,
      name: input.name.trim(),
      message: input.message.trim(),
      createdAt: new Date().toISOString(),
    };
    // Simulated network latency so the loading state is visible.
    await new Promise((resolve) => setTimeout(resolve, 700));
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([wish, ...readStored()].slice(0, 100)));
    } catch {
      // Storage may be unavailable (private mode); the wish still shows for this visit.
    }
    return wish;
  },
};

export const wishesRepository: WishesRepository = localWishesRepository;
