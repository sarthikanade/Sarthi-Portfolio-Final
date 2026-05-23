import svgPaths from "./svg-nt88fgnoc6";

function Group() {
  return (
    <div className="absolute contents left-[123.22px] top-[123.55px]">
      <div className="absolute h-[157.269px] left-[123.22px] top-[123.55px] w-[154.94px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 154.94 157.269">
          <ellipse cx="77.4702" cy="78.6345" fill="url(#paint0_linear_p1)" id="Ellipse 1" rx="77.4702" ry="78.6345" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_p1" x1="77.4702" x2="77.4702" y1="0" y2="157.269">
              <stop stopColor="#FE6E1E" />
              <stop offset="1" stopColor="#F89B3B" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="absolute h-[68.378px] left-[167.28px] overflow-clip top-[168.28px] w-[67.365px]" data-name="User">
        <div className="absolute inset-[12.5%_16.67%]" data-name="Icon">
          <div className="absolute inset-[-2.33%_-2.66%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 47.2977 53.6709">
              <path d={svgPaths.p256e00} id="Icon" stroke="var(--stroke-0, #1E1E1E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.38746" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[71.34px] top-[75px]">
      <Group />
      <p className="[word-break:break-word] absolute font-['Montserrat:Bold',sans-serif] font-bold h-[32.138px] leading-[normal] left-[123.22px] text-[#111] text-[28.649px] top-[75px] w-[152.246px]">PROFILE</p>
      <p className="[word-break:break-word] absolute font-['Montserrat:Regular',sans-serif] font-normal h-[12.992px] leading-[normal] left-[86.84px] text-[17.906px] text-black top-[332.1px] w-[148.204px]">MUMBAI</p>
      <div className="absolute bg-[#efefef] h-[33.505px] left-[71.34px] top-[332.1px] w-[258.683px]" />
      <p className="[word-break:break-word] absolute font-['Montserrat:Regular',sans-serif] font-normal h-[19.146px] leading-[normal] left-[86.84px] opacity-50 text-[11.937px] text-black top-[341.67px] w-[148.204px]">FULL NAME</p>
      <div className="absolute bg-[#efefef] h-[33.505px] left-[71.34px] top-[374.49px] w-[258.683px]" />
      <p className="[word-break:break-word] absolute font-['Montserrat:Regular',sans-serif] font-normal h-[19.146px] leading-[normal] left-[86.84px] opacity-50 text-[11.937px] text-black top-[384.07px] w-[148.204px]">PHONE NUMBER</p>
    </div>
  );
}

function NavItem({ label }: { label: string }) {
  return (
    <button className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <div className="content-stretch flex items-center relative shrink-0 w-full">
        <div className="flex items-center justify-center relative shrink-0 size-[40.415px]">
          <div className="-rotate-90 flex-none">
            <div className="overflow-clip relative size-[40.415px]">
              <div className="absolute bottom-[35.83%] left-1/4 right-1/4 top-[33.33%]">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.2075 12.4613">
                  <path d={svgPaths.p7d93a80} fill="var(--fill-0, #1D1B20)" id="icon" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Montserrat:SemiBold',sans-serif] font-semibold h-[26px] leading-[normal] relative shrink-0 text-[#1e1e1e] text-[21.555px] text-left w-[208px]">{label}</p>
      </div>
    </button>
  );
}

function Frame12() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[13px] items-start left-[79px] top-[451px] w-[234px]">
      <NavItem label="Travel Location" />
      <NavItem label="Edit Password" />
      <NavItem label="Personal Details" />
      <NavItem label="Journey Details" />
    </div>
  );
}

export default function Profile() {
  return (
    <div className="bg-white relative size-full" data-name="PROFILE-1">
      <div className="absolute bg-gradient-to-b from-[#fe6e1e] h-[115px] left-[-3px] to-[#ffae45] top-[-2px] w-[397px]" />
      <div className="absolute bg-white h-[764px] left-0 rounded-[29.843px] top-[56px] w-[389px]" />
      <div className="absolute h-[32px] left-[11px] top-[14px] w-[33px]">
        <div className="absolute inset-[-17.35%_-24.06%_-32.27%_-24.06%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48.8766 47.8766">
            <g filter="url(#filter0_d_p1_977)" id="Ellipse 3">
              <ellipse cx="24.4383" cy="21.5508" fill="var(--fill-0, white)" rx="16.5" ry="16" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="47.8766" id="filter0_d_p1_977" width="48.8766" x="0" y="-2.38419e-07">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="2.38746" />
                <feGaussianBlur stdDeviation="3.96915" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_p1_977" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_p1_977" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute h-[24px] left-[13px] overflow-clip top-[17px] w-[27px]" data-name="Chevron left">
        <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Icon">
          <div className="absolute inset-[-6.22%_-11.05%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.24217 13.4922">
              <path d={svgPaths.p3e06ba80} id="Icon" stroke="var(--stroke-0, #1E1E1E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.49216" />
            </svg>
          </div>
        </div>
      </div>
      <Group1 />
      <Frame12 />
      <div className="absolute h-px left-[79px] top-[485px] w-[241px]" style={{ borderTop: '1px solid rgba(0,0,0,0.7)' }} />
      <div className="absolute h-px left-[79px] top-[537px] w-[241px]" style={{ borderTop: '1px solid rgba(0,0,0,0.7)' }} />
      <div className="absolute h-px left-[79px] top-[590px] w-[241px]" style={{ borderTop: '1px solid rgba(0,0,0,0.7)' }} />
      <div className="absolute h-px left-[79px] top-[641px] w-[241px]" style={{ borderTop: '1px solid rgba(0,0,0,0.7)' }} />
    </div>
  );
}
