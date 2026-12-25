import { type FC, useState } from "react";
import { User } from "lucide-react";
import { getAvatarColor, getInitials } from "#/shared/utils/table.utils";

type AvatarProps = {
  name: string;
  imageUrl?: string;
  /** The size of the avatar and of its initials. */
  styles: string;
};

/**
 * Shows the image, or the initials of the name when there is no image or it cannot be loaded.
 */
export const Avatar: FC<AvatarProps> = ({ name, imageUrl, styles }) => {
  const [failedImageUrl, setFailedImageUrl] = useState<string>();

  if (imageUrl && imageUrl !== failedImageUrl) {
    return (
      <img
        src={imageUrl}
        alt={name}
        className={`shrink-0 rounded-full object-cover ${styles}`}
        onError={() => setFailedImageUrl(imageUrl)}
      />
    );
  }

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full font-semibold ${getAvatarColor(name)} ${styles}`}
    >
      {getInitials(name) || <User className="h-1/2 w-1/2" strokeWidth={1.5} />}
    </div>
  );
};
