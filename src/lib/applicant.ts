import { getSettings } from "./settings";

export const getApplicant = async () => {
  const data = await getSettings();

  return {
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    phone: data.phone,
  };
};
