import type { useContacts } from "@/entities/friend/model/useContacts";
import { useOutletContext } from "react-router-dom";

export const useMessenger = () =>
  useOutletContext<ReturnType<typeof useContacts>>();
