
export default function TrustpilotOurCustomer() {
  function repeat<T>(count: number, fn: (i: number) => T): T[] {
    return Array.from({ length: count }, (_, i) => fn(i));
  }

  return (

    <div className="h-16 flex justify-center sm:justify-around items-center w-full bg-Trustpilot">
      <div className="flex items-center">
        <p className="text-base mr-8 hidden md:flex">Our customers say</p>
        <p className="text-xl mr-4">Excellent</p>
        <span className="flex">
          {repeat(5, (i) => (
            <svg
              key={i}
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 sm:w-6 sm:h-6 ml-1 bg-green-600"
            >
              <path
                d="M7 10.4792L10.0417 9.70833L11.3125 13.625L7 10.4792ZM14 5.41667H8.64583L7 0.375L5.35417 5.41667H0L4.33334 8.54167L2.6875 13.5833L7.02083 10.4583L9.6875 8.54167L14 5.41667Z"
                fill="white"
              />
            </svg>
          ))}
        </span>
        <p className="text-base ml-7 mr-8 hidden lg:inline-block">
          4.8 out of 5 based on 5,748 reviews
        </p>
        <span className="ml-10 lg:ml-0 hidden sm:inline-block">
          <img
            src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='%2316a34a'%3E%3Cpath d='M12 2l2.9 6.2L22 9.3l-5 5.1L18 22 12 18.3 6 22l1-7.6-5-5.1 7.1-1.1L12 2z'/%3E%3C/svg%3E"
            alt="Green Star"
            className="w-6 h-6"
            loading="lazy"
            width={16}
            height={16}
          />
        </span>
        <p className="hidden sm:inline-block text-lg">Trustpilot</p>
      </div>
    </div>

  );
}
