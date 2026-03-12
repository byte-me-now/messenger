export interface ProfileOverlayProps {
  onClose: () => void;
  srcAvatar: string;
  name: string;
  surname: string;
}

export interface UpdateInfoFormProps {
  name: string;
  surname: string;
  onClose: () => void;
}

export interface UploadAvatarProps {
  srcAvatar: string;
  onClose: () => void;
  revalidate: () => void;
}
