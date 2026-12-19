export function FinaleCrownScene() {
  return (
    <div className="finale-stage" aria-hidden="true">
      <svg
        viewBox="0 0 320 280"
        className="finale-crown-svg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle foliage silhouettes behind podium */}
        <path
          d="M28 212C28 184 52 164 76 172C86 150 116 150 128 170C140 164 156 174 156 212H28Z"
          fill="#0F7B43"
          opacity="0.65"
        />
        <path
          d="M174 212C174 178 198 160 220 168C234 146 266 148 276 172C292 172 302 188 302 212H174Z"
          fill="#0F7B43"
          opacity="0.65"
        />

        {/* 3-tier pastel mint pedestal */}
        <ellipse cx="160" cy="238" rx="108" ry="22" fill="#8CD98E" />
        <rect x="52" y="218" width="216" height="20" fill="#8CD98E" />
        <ellipse cx="160" cy="218" rx="108" ry="22" fill="#B5EEB3" />

        <ellipse cx="160" cy="212" rx="86" ry="17" fill="#7ECF82" />
        <rect x="74" y="196" width="172" height="16" fill="#7ECF82" />
        <ellipse cx="160" cy="196" rx="86" ry="17" fill="#A9E8A8" />

        <ellipse cx="160" cy="190" rx="66" ry="13" fill="#6FC475" />
        <rect x="94" y="177" width="132" height="13" fill="#6FC475" />
        <ellipse cx="160" cy="177" rx="66" ry="13" fill="#9CE19B" />

        {/* Crown shadow on top tier */}
        <ellipse cx="160" cy="176" rx="46" ry="8" fill="#59AD60" opacity="0.55" />

        {/* Floating Golden Crown */}
        <g className="crown-float">
          {/* Inner back spikes */}
          <path d="M126 118L138 82L152 114Z" fill="#E65100" />
          <path d="M194 118L182 82L168 114Z" fill="#E65100" />

          {/* Main Crown Body */}
          <path
            d="M104 102L122 162C122 168 139 173 160 173C181 173 198 168 198 162L216 102L186 124L160 72L134 124L104 102Z"
            fill="#FFD426"
          />
          {/* Left-to-right shading */}
          <path
            d="M160 72L186 124L216 102L198 162C198 168 181 173 160 173V72Z"
            fill="#FFC107"
          />

          {/* Crown base band */}
          <path
            d="M119 152C119 158 137 163 160 163C183 163 201 158 201 152L198 163C198 169 181 174 160 174C139 174 122 169 122 163L119 152Z"
            fill="#F59E0B"
          />

          {/* Crown top orbs */}
          <circle cx="102" cy="99" r="8" fill="#FFE066" />
          <circle cx="160" cy="68" r="9.5" fill="#FFE066" />
          <circle cx="218" cy="99" r="8" fill="#FFE066" />

          {/* Center Ruby Diamond */}
          <path d="M160 112L176 130L160 148L144 130Z" fill="#EF4444" />
          <path d="M160 112L176 130L160 148V112Z" fill="#DC2626" />
          <circle cx="160" cy="130" r="3" fill="#FCA5A5" />

          {/* Decorative dots on band */}
          <circle cx="136" cy="157" r="2.6" fill="#FDE68A" />
          <circle cx="148" cy="159" r="2.6" fill="#FDE68A" />
          <circle cx="160" cy="160" r="2.6" fill="#FDE68A" />
          <circle cx="172" cy="159" r="2.6" fill="#FDE68A" />
          <circle cx="184" cy="157" r="2.6" fill="#FDE68A" />
        </g>

        {/* Sparkle stars */}
        <path
          d="M160 44L163 52L171 55L163 58L160 66L157 58L149 55L157 52Z"
          fill="#FFFFFF"
          className="sparkle-twinkle"
        />
        <path
          d="M204 132L206 137L211 139L206 141L204 146L202 141L197 139L202 137Z"
          fill="#FFFFFF"
          className="sparkle-twinkle"
        />
        <path
          d="M112 134L114 138L118 140L114 142L112 146L110 142L106 140L110 138Z"
          fill="#FFFFFF"
          className="sparkle-twinkle"
        />

        {/* Floating trophy/scroll/star accents */}
        <g className="badge-float-left">
          <rect x="64" y="88" width="30" height="12" rx="6" transform="rotate(-14 64 88)" fill="#FBBF24" />
          <rect x="74" y="85" width="7" height="16" rx="2" transform="rotate(-14 74 85)" fill="#3B82F6" />
        </g>
        <g className="badge-float-right">
          <rect x="234" y="72" width="24" height="28" rx="4" transform="rotate(14 234 72)" fill="#FFFFFF" />
          <rect x="237" y="75" width="18" height="22" rx="2" transform="rotate(14 237 75)" fill="#FDE047" />
        </g>
      </svg>
    </div>
  );
}
