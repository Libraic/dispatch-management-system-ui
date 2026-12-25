import { type FC, useState } from "react";
import { User } from "lucide-react";
import { BLANK_STRING } from "#/shared/constants/globalConstants";
import { getAvatarColor, getInitials } from "#/shared/utils/table.utils";

type AvatarProps = {
  name: string;
  imageUrl?: string;
  /** The size of the avatar and of its initials. */
  styles: string;
  /** Whether the initials stand in for a missing image; otherwise the generic person icon does. */
  showInitials?: boolean;
};

/**
 * Shows the image, or a placeholder when there is no image or it cannot be loaded: the initials of the name,
 * or the generic person icon when there are no initials to show.
 */
export const Avatar: FC<AvatarProps> = ({
  name,
  imageUrl,
  styles,
  showInitials = true,
}) => {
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

  const placeholderName = showInitials ? name : BLANK_STRING;

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full font-semibold ${getAvatarColor(placeholderName)} ${styles}`}
    >
      {getInitials(placeholderName) || (
        <User className="h-1/2 w-1/2" strokeWidth={1.5} />
      )}
    </div>
  );
};
