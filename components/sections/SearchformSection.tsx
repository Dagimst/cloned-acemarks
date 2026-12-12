export default function SearchformSection() {
  return (
    <form role="search" method="get" className="searchform w-full pr-5" action="https://www.acemarks.com/search">
      <fieldset className="relative">
        <label htmlFor="side-panel-search-input" style={{ display: "block" } as React.CSSProperties} className="hidden">
          Search
        </label>
        <input
          id="side-panel-search-input"
          type="search"
          className="search-field p-0 m-0 [border:0] text-[length:1rem] h-7 [outline:0] w-full"
          placeholder="Search for anything"
          defaultValue=""
          name="q"
          autoComplete="off"
        />
      </fieldset>
    </form>
  );
}
