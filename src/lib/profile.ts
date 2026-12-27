import { getSettings } from "./settings";

export const getProfile = async (): Promise<string> => {
  const profile = (await getSettings()).profile;
  if (!profile.trim()) throw new Error("Empty profile.");

  return profile;
};
