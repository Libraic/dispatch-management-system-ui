const AVATAR_FILE_TYPES = ["image/jpeg", "image/png"];
const MAX_AVATAR_FILE_SIZE = 5 * 1024 * 1024;

export const ACCEPTED_AVATAR_FILES = AVATAR_FILE_TYPES.join(",");

export const getAvatarFileError = (file: File): string | undefined => {
  if (!AVATAR_FILE_TYPES.includes(file.type)) {
    return "The photo must be a JPEG or PNG file";
  }

  if (file.size > MAX_AVATAR_FILE_SIZE) {
    return "The photo cannot be larger than 5 MB";
  }

  return undefined;
};
