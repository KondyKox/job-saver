/** Inputs and button of the search form, shared by the app and the demo. */
const SearchFields = ({
  keywords,
  location,
}: {
  keywords: string;
  location: string;
}) => {
  return (
    <>
      <div className="field">
        <input
          type="text"
          id="keywords"
          name="keywords"
          placeholder=" "
          required
          defaultValue={keywords}
        />
        <label htmlFor="keywords">Keywords</label>
      </div>

      <div className="field">
        <input
          type="text"
          id="location"
          name="location"
          placeholder=" "
          required
          defaultValue={location}
        />
        <label htmlFor="location">Location</label>
      </div>

      <button
        type="submit"
        className="btn border-4 border-green-700 w-full bg-green-500 hover:bg-green-700 disabled:opacity-50"
      >
        Search
      </button>
    </>
  );
};

export default SearchFields;
