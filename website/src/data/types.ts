/** A string in both site languages. */
export type L<T = string> = { en: T; id: T };

export type Person = {
  slug: string;
  name: string;
  group: 'advisors' | 'trustees' | 'management' | 'supervisor';
  role: L;
  /** file name inside src/assets/people/ */
  photo: string;
  bio: L<string[]>;
  /** Credential lines shown on the card instead of the role (advisors). */
  lines?: L<string[]>;
};

export type Area = { n: 1 | 2 | 3 | 4 | 5 | 6; slug: string; name: L; blurb: L; /** key of src/data/photos.ts */ photo: string };

export type Update = {
  slug: string;
  /** YYYY-MM-DD */
  date: string;
  place: L;
  title: L;
  /** paragraphs; an array item renders as a bullet list. The first item must be a paragraph (card excerpt). */
  body: L<(string | string[])[]>;
  /** files in src/assets/updates/; the first is the cover. position = CSS object-position for crops. */
  photos: { file: string; alt: L; position?: string }[];
};

export type Publication = { slug: string; title: L; type: 'report' | 'brief' | 'note'; file: string };
