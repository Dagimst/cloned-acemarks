import SpinnerIcon2 from "@/components/collections-italian-dress-shoes/icons/SpinnerIcon2";

export default function PaginationSection() {
  return (
    <pagination-theme
      className="pagination pagination-type--infinite block text-center min-h-10.5 relative"
      data-section="template--20680909684979__product-grid"
    >
      <div className="row py-0 px-[11px] max-w-360 mr-[-.25rem] ml-[-.25rem] flex flex-row flex-wrap min-[768px]:py-0 min-[768px]:px-[35px]">
        <div className="small-12 columns py-0 px-1 grow-0 shrink-0 basis-full min-w-0 max-w-full min-[768px]:py-0 min-[768px]:px-[15px]">
          <button className="load-more button">
            <span>Load more</span>
            <span className="loading-overlay hidden w-10.5 h-10.5 absolute top-[50%] left-[50%] z-[20] leading-[0] [transform:translate3d(-50%,-50%,0)]">
              <SpinnerIcon2 />
            </span>
          </button>
        </div>
      </div>
      <span className="loading-overlay hidden w-10.5 h-10.5 absolute top-[50%] left-[50%] z-[20] leading-[0] [transform:translate3d(-50%,-50%,0)]">
        <SpinnerIcon2 />
      </span>
    </pagination-theme>
  );
}
