import { type ChangeEvent, type FC, useEffect, useRef, useState } from "react";
import { Camera } from "lucide-react";
import { Avatar } from "#/shared/ui/Avatar/Avatar";
import type { AvatarChange } from "#/shared/ui/Avatar/Avatar.types";
import {
  ACCEPTED_AVATAR_FILES,
  getAvatarFileError,
} from "#/shared/ui/Avatar/Avatar.utils";
import { ErrorContainer } from "#/shared/ui/ErrorContainer/ErrorContainer";
import { BLANK_STRING } from "#/shared/constants/globalConstants";

type AvatarPickerProps = {
  name: string;
  savedImageUrl?: string;
  change: AvatarChange;
  onChange: (change: AvatarChange) => void;
};

export const AvatarPicker: FC<AvatarPickerProps> = ({
  name,
  savedImageUrl,
  change,
  onChange,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string>();
  const [errorMessage, setErrorMessage] = useState<string>();

  useEffect(() => {
    if (!change) {
      setPreviewUrl(undefined);
      return;
    }

    const url = URL.createObjectURL(change);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [change]);

  const imageUrl = change === undefined ? savedImageUrl : previewUrl;

  const selectFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Without this, selecting the same file again would not trigger a change.
    event.target.value = BLANK_STRING;
    if (!file) {
      return;
    }

    const fileError = getAvatarFileError(file);
    setErrorMessage(fileError);
    if (!fileError) {
      onChange(file);
    }
  };

  const removeAvatar = () => {
    setErrorMessage(undefined);
    onChange(savedImageUrl ? null : undefined);
  };

  return (
    <div className="flex flex-col items-center gap-y-2">
      <button
        type="button"
        aria-label={imageUrl ? "Change photo" : "Add photo"}
        className="group relative rounded-full hover:cursor-pointer"
        onClick={() => fileInputRef.current?.click()}
      >
        <Avatar
          name={name}
          imageUrl={imageUrl}
          styles="h-[7.5rem] w-[7.5rem] text-[2rem] border border-sidebar-divider"
        />
        <span className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
          <Camera size={24} strokeWidth={1.75} />
        </span>
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept={ACCEPTED_AVATAR_FILES}
        className="hidden"
        onChange={selectFile}
      />
      {imageUrl && (
        <button
          type="button"
          className="text-[0.8rem] text-sidebar-item hover:cursor-pointer hover:text-error-red"
          onClick={removeAvatar}
        >
          Remove photo
        </button>
      )}
      {errorMessage && <ErrorContainer errorMessage={errorMessage} />}
    </div>
  );
};
