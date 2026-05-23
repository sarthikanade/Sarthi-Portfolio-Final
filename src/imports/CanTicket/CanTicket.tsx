export default function CanTicket() {
  return (
    <div className="relative size-full" style={{ backgroundImage: "linear-gradient(-82.4641deg, rgb(254, 110, 30) 22.073%, rgb(248, 155, 59) 93.368%)" }} data-name="can ticket">
      {/* White rounded bottom sheet */}
      <div className="absolute bg-white h-[624px] left-0 rounded-tl-[68px] rounded-tr-[68px] shadow-[10px_10px_12.4px_14px_rgba(0,0,0,0.25)] top-[220px] w-[390px]" />

      {/* Back button circle */}
      <div className="absolute left-[16px] size-[50px] top-[11px]">
        <div className="absolute inset-[-18.6%_-26.6%_-34.6%_-26.6%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 76.6 76.6">
            <g filter="url(#filter0_d_ct)">
              <circle cx="38.3" cy="34.3" fill="white" r="25" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="76.6" id="filter0_d_ct" width="76.6" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="4" />
                <feGaussianBlur stdDeviation="6.65" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_ct" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_ct" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute h-[37px] left-[20px] overflow-clip top-[17px] w-[39px]">
        <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4">
          <div className="absolute inset-[-6.76%_-12.82%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.25 21">
              <path d="M11 19.75L1.25 10.5L11 1.25" stroke="#1E1E1E" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            </svg>
          </div>
        </div>
      </div>

      {/* Header text */}
      <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[19px] items-center leading-[0] left-[67px] text-center text-white top-[86px] w-[256px]">
        <div className="flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[28px] w-[241px]">
          <p className="leading-[0.9]">Cancel Ticket</p>
        </div>
        <div className="flex flex-col font-['Montserrat:Regular',sans-serif] font-normal h-[14px] justify-center min-w-full relative shrink-0 text-[16px] w-[min-content]">
          <p className="leading-[97.73999786376953%]">Please confirm below</p>
        </div>
      </div>

      {/* Your Ticket header */}
      <div className="absolute bg-[#ff9f45] content-stretch drop-shadow-[0px_-4px_7.65px_rgba(0,0,0,0.25)] flex h-[51px] items-center justify-center left-[24px] px-[84px] py-[11px] rounded-[11px] top-[194px] w-[346px]">
        <div className="[word-break:break-word] flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[24px] text-center text-white whitespace-nowrap">
          <p className="leading-[97.73999786376953%]">Your Ticket</p>
        </div>
      </div>

      {/* Ticket info */}
      <p className="[word-break:break-word] absolute font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] left-[25px] text-[#1e1e1e] text-[16px] top-[278px] w-[134px]">One Way Journey (J)</p>
      <p className="[word-break:break-word] absolute font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] left-[278px] text-[#1e1e1e] text-[16px] top-[278px] whitespace-nowrap">Rs. 50.00/-</p>
      <p className="[word-break:break-word] absolute font-['Montserrat:Regular',sans-serif] font-normal leading-[normal] left-[180px] text-[#1e1e1e] text-[16px] top-[302px] w-[196px]">UTS NO.: XXXXXXXXXXX</p>

      {/* From card */}
      <div className="absolute content-stretch flex flex-col items-start left-[14px] top-[336px] w-[176px]">
        <div className="drop-shadow-[0px_-1px_5.4px_rgba(0,0,0,0.25),0px_4px_2px_rgba(0,0,0,0.25)] h-[97px] relative rounded-[13px] w-full" style={{ backgroundImage: "linear-gradient(92.9525deg, rgb(0, 114, 220) 20.002%, rgb(0, 200, 255) 98.618%)" }}>
          <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[2px] items-start leading-[normal] left-[13px] text-white top-[11px] w-[155px]">
            <p className="font-['Montserrat:Regular',sans-serif] font-normal min-w-full relative shrink-0 text-[13px] w-[min-content]">From:</p>
            <p className="font-['Montserrat:Bold',sans-serif] font-bold min-w-full relative shrink-0 text-[20px] w-[min-content]">Ghatkopar- GC</p>
          </div>
        </div>
      </div>

      {/* To card */}
      <div className="absolute content-stretch flex flex-col items-start left-[200px] top-[336px]">
        <div className="drop-shadow-[0px_-1px_5.4px_rgba(0,0,0,0.25),0px_4px_2px_rgba(0,0,0,0.25)] h-[97px] relative rounded-[13px] w-[176px]" style={{ backgroundImage: "linear-gradient(92.9525deg, rgb(0, 114, 220) 20.002%, rgb(0, 200, 255) 98.618%)" }}>
          <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[2px] items-start leading-[normal] left-[13px] text-white top-[11px] w-[155px]">
            <p className="font-['Montserrat:Regular',sans-serif] font-normal min-w-full relative shrink-0 text-[13px] w-[min-content]">To:</p>
            <p className="font-['Montserrat:Bold',sans-serif] font-bold min-w-full relative shrink-0 text-[20px] w-[min-content]">Thane-TNA</p>
          </div>
        </div>
      </div>

      {/* Passenger row */}
      <p className="[word-break:break-word] absolute font-['Montserrat:Regular',sans-serif] font-normal leading-[normal] left-[18px] text-[#1e1e1e] text-[16px] top-[466px] w-[196px] whitespace-pre-wrap">{`Adult: 2    Child: 0`}</p>
      <div className="absolute bg-[#ff9f45] h-[30px] left-[17px] rounded-[9px] top-[521px] w-[108px]" />
      <div className="[word-break:break-word] absolute content-stretch flex items-center justify-between leading-[normal] left-[24px] text-[#1e1e1e] text-[16px] top-[500px] w-[350px]">
        <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[76px]">
          <p className="font-['Montserrat:Bold',sans-serif] font-bold relative shrink-0 w-full">First (FC)</p>
        </div>
        <div className="content-stretch flex flex-col font-normal gap-[3px] items-start relative shrink-0 w-[153px]">
          <p className="font-['Montserrat:Regular',sans-serif] relative shrink-0 w-full">Ordinary Train (O)</p>
        </div>
      </div>

      {/* Refund notice */}
      <div className="[word-break:break-word] absolute font-['Montserrat:Regular',sans-serif] font-normal leading-[0] left-[20px] text-[#ff5b51] text-[12px] top-[582px] w-[350px]">
        <p className="leading-[normal] mb-0">REFUND INFO</p>
        <p className="leading-[normal]">
          Cancelling this ticket will refund Rs. 42.00/- to your wallet.
          <br aria-hidden="true" />
          Processing takes 2 working days. GST of Rs. 3.10/- is non-refundable.
        </p>
      </div>

      {/* Cancel button */}
      <div className="absolute bg-gradient-to-r from-[#ef4163] h-[51px] left-[20px] rounded-[11px] to-[#f89b3b] to-[99.98%] top-[706px] via-[#f75841] via-[83.173%] w-[346px]" />
      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] left-[193px] text-[20px] text-center text-white top-[732px] w-[292px]">
        <p className="leading-[97.73999786376953%]">Cancel This Ticket</p>
      </div>

      {/* Go back link */}
      <p className="[word-break:break-word] absolute font-['Montserrat:Regular',sans-serif] font-normal leading-[normal] left-[130px] text-[#504e4e] text-[14px] top-[768px] whitespace-nowrap">Keep my ticket instead</p>
    </div>
  );
}
