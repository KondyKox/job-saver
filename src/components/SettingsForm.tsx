import { saveSettings } from "@/app/actions/settings";
import { getSettings } from "@/lib/settings";
import { connection } from "next/server";
import SubmitButton from "./SubmitButton";

const SettingsForm = async () => {
  await connection();
  const s = await getSettings();

  return (
    <form
      action={saveSettings}
      className="flex flex-col gap-2 bg-neutral-800 rounded-2xl px-4 py-8"
    >
      <div className="field">
        <input
          type="text"
          id="firstName"
          name="firstName"
          placeholder=" "
          required
          defaultValue={s.firstName}
        />
        <label htmlFor="firstName">First Name</label>
      </div>

      <div className="field">
        <input
          type="text"
          id="lastName"
          name="lastName"
          placeholder=" "
          required
          defaultValue={s.lastName}
        />
        <label htmlFor="lastName">Last Name</label>
      </div>

      <div className="field">
        <input
          type="email"
          id="email"
          name="email"
          placeholder=" "
          required
          defaultValue={s.email}
        />
        <label htmlFor="email">Email</label>
      </div>
      <div className="field">
        <input
          type="tel"
          id="phone"
          name="phone"
          placeholder=" "
          required
          defaultValue={s.phone}
        />
        <label htmlFor="phone">Phone</label>
      </div>
      <div className="field">
        <textarea
          id="profile"
          name="profile"
          placeholder=" "
          required
          defaultValue={s.profile}
        />
        <label htmlFor="profile">Profile</label>
      </div>

      <div className="field">
        <textarea
          id="aiRules"
          name="aiRules"
          placeholder=" "
          defaultValue={s.aiRules}
        />
        <label htmlFor="aiRules">AI Rules</label>
      </div>

      <SubmitButton />
    </form>
  );
};

export default SettingsForm;
