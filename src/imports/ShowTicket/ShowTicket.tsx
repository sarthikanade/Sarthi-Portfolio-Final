function TicketCard({ from, to, utsNo, status, statusColor }: { from: string; to: string; utsNo: string; status: string; statusColor: string }) {
  return (
    <div className="bg-[#f4f4f4] content-stretch drop-shadow-[0px_7px_5.6px_rgba(0,0,0,0.25)] flex flex-col gap-[8px] items-start px-[14px] py-[12px] rounded-[13px] w-full">
      <div className="flex items-center justify-between w-full">
        <p className="font-['Montserrat:Bold',sans-serif] font-bold text-[#fe6e1e] text-[16px]">One Way Journey (J)</p>
        <span className={`${statusColor} text-[11px] font-['Montserrat:Bold',sans-serif] font-bold px-[8px] py-[3px] rounded-full`}>{status}</span>
      </div>
      <div className="flex items-center gap-[8px] w-full">
        <div className="flex flex-col gap-[2px]">
          <p className="font-['Montserrat:Regular',sans-serif] font-normal text-[#504e4e] text-[11px]">From</p>
          <p className="font-['Montserrat:Bold',sans-serif] font-bold text-[#1e1e1e] text-[15px]">{from}</p>
        </div>
        <div className="flex items-center flex-1 justify-center">
          <svg width="40" height="12" viewBox="0 0 40 12" fill="none">
            <path d="M2 6H36M30 1L36 6L30 11" stroke="#fe6e1e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="flex flex-col gap-[2px] items-end">
          <p className="font-['Montserrat:Regular',sans-serif] font-normal text-[#504e4e] text-[11px]">To</p>
          <p className="font-['Montserrat:Bold',sans-serif] font-bold text-[#1e1e1e] text-[15px]">{to}</p>
        </div>
      </div>
      <div className="flex items-center justify-between w-full">
        <p className="font-['Montserrat:Regular',sans-serif] font-normal text-[#504e4e] text-[12px]">UTS NO.: {utsNo}</p>
        <p className="font-['Montserrat:Bold',sans-serif] font-bold text-[#1e1e1e] text-[15px]">Rs. 50.00/-</p>
      </div>
      <p className="font-['Montserrat:Regular',sans-serif] font-normal text-[#767676] text-[11px]">Valid for 1 hour  •  Adult: 2    Child: 0</p>
    </div>
  );
}

export default function ShowTicket() {
  return (
    <div className="relative size-full" style={{ backgroundImage: "linear-gradient(-64.8463deg, rgb(254, 110, 30) 37.682%, rgb(248, 155, 59) 96.354%)" }} data-name="show ticket">
      {/* White rounded bottom sheet */}
      <div className="absolute bg-white h-[709px] left-0 rounded-tl-[68px] rounded-tr-[68px] shadow-[10px_10px_12.4px_14px_rgba(0,0,0,0.25)] top-[135px] w-[390px]" />

      {/* Back button circle */}
      <div className="absolute left-[16px] size-[50px] top-[11px]">
        <div className="absolute inset-[-18.6%_-26.6%_-34.6%_-26.6%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 76.6 76.6">
            <g filter="url(#filter0_d_st)">
              <circle cx="38.3" cy="34.3" fill="white" r="25" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="76.6" id="filter0_d_st" width="76.6" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="4" />
                <feGaussianBlur stdDeviation="6.65" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_st" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_st" mode="normal" result="shape" />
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

      {/* Title */}
      <p className="[word-break:break-word] absolute font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] left-[138px] text-[20px] text-black top-[155px] whitespace-nowrap">My Tickets</p>

      {/* Ticket cards */}
      <div className="absolute content-stretch flex flex-col gap-[18px] items-start left-[13px] top-[192px] w-[364px]">
        <TicketCard
          from="Ghatkopar"
          to="Thane"
          utsNo="XXXXXXXXXXX"
          status="Active"
          statusColor="bg-green-100 text-green-700"
        />
        <TicketCard
          from="Thane"
          to="Ghatkopar"
          utsNo="YYYYYYYYYYY"
          status="Expiring Soon"
          statusColor="bg-yellow-100 text-yellow-700"
        />
      </div>

      {/* No more tickets */}
      <p className="[word-break:break-word] absolute font-['Montserrat:Regular',sans-serif] font-normal leading-[normal] left-[13px] text-[#767676] text-[14px] top-[500px] w-[364px] text-center">No older tickets available</p>

      {/* Book New Ticket button */}
      <div className="absolute bg-gradient-to-r from-[#ef4163] h-[62px] left-[20px] rounded-[11px] to-[#f89b3b] to-[99.98%] top-[756px] via-[#f75841] via-[83.173%] w-[350px]" />
      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] left-[195px] text-[20px] text-center text-white top-[787px] w-[292px]">
        <p className="leading-[97.73999786376953%]">Book New Ticket</p>
      </div>
    </div>
  );
}
