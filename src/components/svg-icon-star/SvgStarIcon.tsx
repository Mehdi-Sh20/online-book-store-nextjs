
type StarIconProps = {
  className?: string
}

export default function SvgStarIcon({ className = 'w-7 h-7 text-yellow-400' }: StarIconProps) {

  return (
    <div>
      {
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
        >
          <path d="M12 2l2.9 6.6L22 9.2l-5 4.9 1.2 7.1L12 18.3 5.8 21.2 7 14.1 2 9.2l7.1-1L12 2z" />
        </svg>

      }
    </div>

  )
}
