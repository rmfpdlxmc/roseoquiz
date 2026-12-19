export function HomeCharactersScene() {
  return (
    <div className="home-characters-stage" aria-hidden="true">
      <svg
        viewBox="0 0 380 210"
        className="home-characters-svg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Ground hill */}
        <path
          d="M0 176C65 152 140 156 196 168C262 182 325 154 380 168V210H0V176Z"
          fill="#0C733F"
        />
        <path
          d="M0 188C82 168 175 176 250 186C310 194 345 178 380 184V210H0V188Z"
          fill="#095D32"
        />

        {/* LEFT CHARACTER: Cute Hero Holding a Flag */}
        <g className="char-bounce-left">
          {/* Flagpole & Waving Flag */}
          <rect x="40" y="34" width="5" height="132" rx="2.5" fill="#FDE68A" />
          <circle cx="42.5" cy="32" r="5" fill="#FBBF24" />
          <path
            d="M45 38C64 31 82 44 102 36V72C82 80 64 67 45 74V38Z"
            fill="#FF4D79"
          />
          {/* Flag emblem */}
          <circle cx="72" cy="54" r="9" fill="#FFFFFF" opacity="0.92" />
          <path
            d="M72 47L74 52L79 52L75 55L76.5 60L72 57L67.5 60L69 55L65 52L70 52Z"
            fill="#FF9600"
          />

          {/* Cape */}
          <path d="M84 114L66 156L106 156L102 114Z" fill="#EF4444" />

          {/* Legs & Boots */}
          <rect x="86" y="148" width="12" height="22" rx="4" fill="#1E3A8A" />
          <rect x="104" y="148" width="12" height="22" rx="4" fill="#1E3A8A" />
          <rect x="83" y="164" width="16" height="10" rx="5" fill="#F59E0B" />
          <rect x="103" y="164" width="16" height="10" rx="5" fill="#F59E0B" />

          {/* Torso */}
          <rect x="82" y="110" width="38" height="42" rx="14" fill="#38BDF8" />
          {/* Belt */}
          <rect x="82" y="138" width="38" height="6" fill="#FBBF24" />
          <circle cx="101" cy="141" r="4.5" fill="#FFFFFF" />

          {/* Left Arm holding flagpole */}
          <path
            d="M84 118C70 116 56 112 45 106"
            stroke="#FDBA74"
            strokeWidth="10"
            strokeLinecap="round"
          />
          {/* Right Arm waving */}
          <path
            d="M118 118C130 112 138 102 142 92"
            stroke="#FDBA74"
            strokeWidth="10"
            strokeLinecap="round"
          />

          {/* Head */}
          <circle cx="101" cy="84" r="26" fill="#FED7AA" />
          {/* Hair */}
          <path
            d="M75 80C75 60 88 50 104 52C119 54 128 65 127 80C121 71 112 68 101 69C90 70 82 73 75 80Z"
            fill="#451A03"
          />
          {/* Hero Mask */}
          <rect x="80" y="75" width="42" height="14" rx="7" fill="#EF4444" />
          {/* Eyes */}
          <circle cx="92" cy="82" r="4.2" fill="#FFFFFF" />
          <circle cx="110" cy="82" r="4.2" fill="#FFFFFF" />
          <circle cx="93" cy="82" r="2.2" fill="#111827" />
          <circle cx="111" cy="82" r="2.2" fill="#111827" />
          {/* Smile */}
          <path
            d="M94 95C98 99 104 99 108 95"
            stroke="#9A3412"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </g>

        {/* RIGHT CHARACTER: Cute Driver Riding a Sporty Car */}
        <g className="char-bounce-right">
          {/* Speed lines */}
          <line x1="168" y1="146" x2="188" y2="146" stroke="#A7F3D0" strokeWidth="3" strokeLinecap="round" />
          <line x1="158" y1="158" x2="182" y2="158" stroke="#A7F3D0" strokeWidth="3" strokeLinecap="round" />

          {/* Driver Upper Body inside car */}
          <g transform="translate(244, 58)">
            {/* Hair / Helmet */}
            <circle cx="28" cy="30" r="25" fill="#F97316" />
            <path d="M8 28C10 12 24 6 38 10C48 13 52 22 52 30H8Z" fill="#EA580C" />
            {/* Face */}
            <circle cx="28" cy="33" r="20" fill="#FED7AA" />
            {/* Goggles */}
            <rect x="10" y="18" width="36" height="12" rx="6" fill="#0F172A" />
            <circle cx="20" cy="24" r="5" fill="#38BDF8" />
            <circle cx="36" cy="24" r="5" fill="#38BDF8" />
            <circle cx="18.5" cy="22.5" r="1.5" fill="#FFFFFF" />
            <circle cx="34.5" cy="22.5" r="1.5" fill="#FFFFFF" />
            {/* Happy smile */}
            <path
              d="M21 41C25 46 31 46 35 41"
              stroke="#9A3412"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            {/* Shoulders */}
            <path d="M8 52C8 46 48 46 48 52V64H8V52Z" fill="#FACC15" />
          </g>

          {/* Car Windshield */}
          <path d="M228 118L244 96H294L306 118H228Z" fill="#BAE6FD" opacity="0.85" />

          {/* Car Body */}
          <path
            d="M190 142C190 126 204 116 222 116H316C336 116 352 128 352 146V158C352 164 347 168 340 168H202C195 168 190 163 190 156V142Z"
            fill="#FF9600"
          />
          {/* Racing Stripe */}
          <rect x="206" y="136" width="128" height="10" rx="5" fill="#FDE047" />
          {/* Headlight */}
          <ellipse cx="344" cy="136" rx="6" ry="8" fill="#FEF08A" />

          {/* Wheels */}
          <g>
            <circle cx="226" cy="168" r="19" fill="#1F2937" />
            <circle cx="226" cy="168" r="9" fill="#E5E7EB" />
            <circle cx="226" cy="168" r="3.5" fill="#6B7280" />
          </g>
          <g>
            <circle cx="316" cy="168" r="19" fill="#1F2937" />
            <circle cx="316" cy="168" r="9" fill="#E5E7EB" />
            <circle cx="316" cy="168" r="3.5" fill="#6B7280" />
          </g>
        </g>
      </svg>
    </div>
  );
}
