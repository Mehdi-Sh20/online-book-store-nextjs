export default function StarIcon({ size = 52 }: { size?: number }) {
  
    return (
        <div>
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
            width={size}
            height={size}
        >
            <path
            fill="#d4b275"
            d="M256 0l38 146 86-86-58 110 134 38-134 38 58 110-86-86-38 146-38-146-86 86 58-110-134-38 134-38-58-110 86 86z"
            />
        </svg>
        </div>
  );
}
