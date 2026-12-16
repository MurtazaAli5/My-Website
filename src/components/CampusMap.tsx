export function CampusMap() {
  return (
    <svg
      viewBox="0 0 480 320"
      role="img"
      aria-labelledby="campus-map-title"
      className="h-auto w-full"
    >
      <title id="campus-map-title">
        Schematic map of Northbridge Academy on Main Baghbanpura Bazaar, near
        Shalimar Link Road and GT Road, Lahore.
      </title>

      <rect width="480" height="320" fill="#FBFAF5" />

      {/* GT Road */}
      <line x1="408" y1="0" x2="408" y2="320" stroke="#D6D3C6" strokeWidth="30" />
      <line x1="408" y1="0" x2="408" y2="320" stroke="#FBFAF5" strokeWidth="22" />
      <line
        x1="408"
        y1="0"
        x2="408"
        y2="320"
        stroke="#D6D3C6"
        strokeWidth="1"
        strokeDasharray="6 8"
      />

      {/* Main Baghbanpura Bazaar */}
      <line x1="0" y1="176" x2="408" y2="176" stroke="#D6D3C6" strokeWidth="30" />
      <line x1="0" y1="176" x2="408" y2="176" stroke="#FBFAF5" strokeWidth="22" />
      <line
        x1="0"
        y1="176"
        x2="408"
        y2="176"
        stroke="#D6D3C6"
        strokeWidth="1"
        strokeDasharray="6 8"
      />

      {/* Shalimar Link Road */}
      <line
        x1="70"
        y1="320"
        x2="330"
        y2="34"
        stroke="#D6D3C6"
        strokeWidth="24"
      />
      <line
        x1="70"
        y1="320"
        x2="330"
        y2="34"
        stroke="#FBFAF5"
        strokeWidth="16"
      />
      <line
        x1="70"
        y1="320"
        x2="330"
        y2="34"
        stroke="#D6D3C6"
        strokeWidth="1"
        strokeDasharray="6 8"
      />

      {/* Orange Line */}
      <line
        x1="442"
        y1="0"
        x2="442"
        y2="320"
        stroke="#C23B2A"
        strokeWidth="2"
        strokeDasharray="5 5"
      />
      <rect x="436" y="168" width="12" height="12" fill="#C23B2A" />

      {/* Labels */}
      <text x="20" y="160" fill="#5D6572" fontSize="10">
        Main Baghbanpura Bazaar
      </text>
      <text
        x="400"
        y="18"
        textAnchor="end"
        fill="#5D6572"
        fontSize="10"
      >
        GT Road
      </text>
      <text
        x="430"
        y="156"
        textAnchor="end"
        fill="#C23B2A"
        fontSize="9"
        fontWeight="600"
      >
        Orange Line
      </text>
      <text
        transform="rotate(-52 110 270)"
        x="110"
        y="270"
        fill="#5D6572"
        fontSize="10"
      >
        Shalimar Link Road
      </text>

      {/* Shalimar Gardens */}
      <rect
        x="24"
        y="24"
        width="96"
        height="46"
        fill="none"
        stroke="#D6D3C6"
        strokeWidth="1"
      />
      <text x="36" y="44" fill="#5D6572" fontSize="10">
        Shalimar
      </text>
      <text x="36" y="58" fill="#5D6572" fontSize="10">
        Gardens
      </text>

      {/* Academy marker */}
      <rect x="238" y="158" width="26" height="26" fill="#C23B2A" />
      <path
        d="M244 171.5 250 177.5 259 165"
        fill="none"
        stroke="#FBFAF5"
        strokeWidth="2.6"
        strokeLinecap="square"
      />
      <text x="274" y="170" fill="#152238" fontSize="11" fontWeight="700">
        Northbridge Academy
      </text>
      <text x="274" y="183" fill="#5D6572" fontSize="9.5">
        Main Baghbanpura Bazaar
      </text>

      {/* Compass */}
      <g transform="translate(40,272)">
        <line x1="0" y1="24" x2="0" y2="4" stroke="#152238" strokeWidth="1.5" />
        <path d="M0 0 4 9 -4 9Z" fill="#152238" />
        <text
          x="0"
          y="38"
          textAnchor="middle"
          fill="#5D6572"
          fontSize="9"
        >
          N
        </text>
      </g>

      <text x="400" y="310" textAnchor="end" fill="#5D6572" fontSize="9">
        Schematic map, not to scale.
      </text>
    </svg>
  );
}
