
export default function HalfStar() {
  
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className="w-4 h-4"
    >
      <defs>
        <linearGradient id="halfFill" x1="0" x2="100%" y1="0" y2="0">
          <stop offset="50%" stopColor="black" />
          <stop offset="50%" stopColor="white" />
        </linearGradient>
      </defs>
      <path
        fill="url(#halfFill)"
        stroke="black"
        strokeWidth="1"
        d="M12 .587l3.668 7.431L24 9.753l-6 5.847 1.416 8.264L12 19.771l-7.416 4.093L6 15.6 0 9.753l8.332-1.735z"
      />
    </svg>
  );
}
