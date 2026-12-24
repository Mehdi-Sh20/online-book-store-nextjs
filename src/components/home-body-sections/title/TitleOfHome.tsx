
import Image from "next/image";

export default function TitleOfHome() {

  return (

    <div className="w-full py-2 sm:py-2 bg-title px-2 sm:px-5 flex items-center sm:block">
      <div className="flex flex-wrap items-center justify-evenly gap-8 pb-1 text-center sm:text-left">
        <div className="flex items-center">
          <Image 
            src="/logo/logo-free.jpg"
            alt="delivery icon"
            loading="lazy"
            decoding="async" 
            width={38}
            height={38}
            sizes="40px"
            className="p-0 w-10 h-10 sm:p-1 bg-white rounded-full"
          />
          <div className="ml-3 text-white">
            <p className="sm:font-semibold text-xs sm:text-sm whitespace-nowrap">
              Life giving resources. Faithfully delivered
            </p>
            <p className="text-xs font-sans">
              FREE delivery on orders over $12
            </p>
          </div>
        </div>
        <div className="hidden md:flex items-center">
          <Image 
            src="/logo/logo-save.jpg"
            alt="UK icon"
            loading="lazy"
            width={38}
            height={38}
            sizes="40px"
            decoding="async"
            data-nimg="1"
            className="p-1 w-10 h-10 bg-white rounded-full"
          />
          <div className="ml-3 text-white">
            <p className="font-semibold text-sm">
              Serving over 2 million Schools in the world
            </p>
            <p className="text-xs font-sans">
              with all, Books and School Supplies
            </p>
          </div>
        </div>
        <div className="hidden lg:flex items-center">
          <Image
            src="/logo/logo-school.png"
            alt="church icon"
            loading="lazy"
            width={38}
            height={38}
            sizes="40px"
            decoding="async"
            data-nimg="1"
            className="p-1 w-10 h-10 bg-white rounded-full"
          />
          <div className="ml-3 text-white">
            <p className="font-semibold text-sm">
              Our Buy-Now-Pay-Later accounts used
            </p>
            <p className="text-xs font-sans">
              by over 1,600 UK, EU organizations & Schools
            </p>
          </div>
        </div>
        <div className="hidden xl:flex text-white">
          <div className="flex justify-center items-center">
            <div className="w-9 h-9 p-1 bg-white rounded-full flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="#006400"
              >
                <path d="M12 .587l3.668 7.431L24 9.748l-6 5.853L19.335 24 12 19.897 4.665 24 6 15.601 0 9.748l8.332-1.73z" />
              </svg>
            </div>
            <div className="flex flex-col ml-3 text-white">
              <div className="flex justify-center items-center mb-1">
                <p className="font-semibold text-sm">Excellent 4.8 out of 5</p>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="white"
                  className="mx-1 w-3 h-3"
                >
                  <path d="M12 .587l3.668 7.431L24 9.748l-6 5.853L19.335 24 12 19.897 4.665 24 6 15.601 0 9.748l8.332-1.73z" />
                </svg>
                <p className="text-sm font-semibold">Trustpilot</p>
              </div>
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-3 h-3 ml-1 bg-green-500"
                  >
                    <path
                      d="M7 10.4792L10.0417 9.70833L11.3125 13.625L7 10.4792ZM14 5.41667H8.64583L7 0.375L5.35417 5.41667H0L4.33334 8.54167L2.6875 13.5833L7.02083 10.4583L9.6875 8.54167L14 5.41667Z"
                      fill="white"
                    />
                  </svg>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
