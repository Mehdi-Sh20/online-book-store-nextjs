
export default function Head() {
  
  return (
    <>
      <meta charSet="UTF-8" />
      <meta name="theme-color" content="#ffffff" />

      {/* Font Awesome: */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />
      {/* Google Fonts: */}
      <link
        href="https://fonts.googleapis.com/css2?family=Caveat:wght@400..700&family=Crimson+Pro:ital,wght@0,200..900;1,200..900&family=Dancing+Script:wght@400..700&display=swap"
        rel="stylesheet"
      />
      <link 
        href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400..700&display=swap" rel="stylesheet">
      </link>
      {/* Local Preload Font: */}
      <link
        rel="preload"
        href="/fonts/GreatVibes.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
    </>
  );
}
