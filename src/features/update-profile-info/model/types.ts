export interface ProfileOverlayProps {
  onClose: () => void;
  srcAvatar: string;
}

export interface UpdateInfoFormProps {
  onClose: () => void;
}

export interface UploadAvatarProps {
  srcAvatar: string;
  onClose: () => void;
  revalidate: () => void;
}
