export type ChapterFormData = {
  title?: string;
  published?: boolean;
  // Only when editing an existing chapter
  video?: string;
  notes?: string;
  homework?: string;
};
