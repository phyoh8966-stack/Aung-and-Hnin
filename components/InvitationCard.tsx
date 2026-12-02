export default function InvitationCard() {
  return (
    <section className="flex justify-center items-center py-12 px-4 bg-[#fdfbf7]">
      {/* Vintage Frame Card Box */}
      <div className="relative max-w-lg w-full bg-[#fcfaf6] border-[6px] border-double border-[#2c2c2c] p-6 sm:p-10 text-center text-neutral-800 shadow-2xl rounded-sm">
        
        {/* Header Title */}
        <h2 className="text-xl sm:text-2xl font-bold tracking-wide text-neutral-900 mb-2 leading-snug">
          စုလျားရစ်ပတ်ထိမ်းမြားမင်္ဂလာဖိတ်ကြားလွှာ
        </h2>

        {/* Vintage Divider Ornament */}
        <div className="flex justify-center items-center my-3 text-neutral-500">
          <span className="h-[1px] w-12 bg-neutral-400"></span>
          <span className="mx-3 text-sm">❦</span>
          <span className="h-[1px] w-12 bg-neutral-400"></span>
        </div>

        {/* Religious Invocation */}
        <p className="text-xs sm:text-sm font-semibold text-neutral-700 mb-4 tracking-wide">
          အနန္တောအနန္တငါးပါးဦးထိပ်ထားလျက်
        </p>

        {/* Groom & Parents Section */}
        <div className="text-sm sm:text-base leading-relaxed space-y-1 mb-4">
          <p className="text-xs sm:text-sm text-neutral-600">မကွေးမြို့နေ</p>
          <p className="font-semibold text-neutral-900">
            ဦးဇော်မိုး + ဒေါ်ဝင်းဌေး တို့၏သား
          </p>
          <h3 className="text-2xl font-bold py-2 text-neutral-900 tracking-wider">
            မောင်အောင်မိုးဟိန်း
          </h3>
        </div>

        <p className="font-bold text-sm my-1 text-neutral-700">နှင့်</p>

        {/* Bride & Parents Section */}
        <div className="text-sm sm:text-base leading-relaxed space-y-1 mb-5">
          <p className="text-xs sm:text-sm text-neutral-600">မကွေးမြို့နေ</p>
          <p className="font-semibold text-neutral-900">
            ဦးကျော်မြ + ဒေါ်ချိုချိုသန်း တို့၏သမီး
          </p>
          <h3 className="text-2xl font-bold py-2 text-neutral-900 tracking-wider">
            မနှင်းခက်ချို (ခ) မချိုစန္ဒာကျော်
          </h3>
        </div>

        {/* Invitation Text */}
        <p className="text-xs sm:text-sm text-neutral-700 my-4 leading-relaxed font-medium">
          တို့ကို နှစ်ဖက်မိဘတို့ဝတ်တရားရှိသည်နှင့်အညီ စုလျားရစ်ပတ်ထိမ်းမြားမင်္ဂလာဆောင်နှင်းပေးမည်ဖြစ်ပါသဖြင့် ဂုဏ်သရေရှိလူကြီးမင်းတို့အား တက်ရောက်ချီးမြှင့်ပေးပါရန် နှစ်ဖက်သောလူကြီးမိဘများနှင့် မင်္ဂလာမောင်နှံတို့မှ ခင်မင်လေးစားစွာဖြင့် ဖိတ်ကြားအပ်ပါသည်။
        </p>

        {/* Ornament Line */}
        <div className="flex justify-center items-center my-4 text-neutral-500">
          <span className="h-[1px] w-16 bg-neutral-400"></span>
          <span className="mx-2 text-xs">◆</span>
          <span className="h-[1px] w-16 bg-neutral-400"></span>
        </div>

        {/* Date, Time & Venue */}
        <div className="space-y-3 text-neutral-800">
          <div className="flex items-center justify-center gap-2">
            <span className="text-lg">📅</span>
            <span className="font-bold tracking-wider text-base sm:text-lg">
              7. DECEMBER. 2026
            </span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="text-lg">🕒</span>
            <span className="font-semibold text-sm sm:text-base text-neutral-700">
              8:00 AM - 12:00 PM
            </span>
          </div>
          <div className="pt-2">
            <div className="flex items-center justify-center gap-1">
              <span className="text-lg">📍</span>
              <p className="font-bold text-sm sm:text-base text-neutral-900">
                မင်္ဂလာကျင်းပမည့်နေရာ- နန်းထိုက်သူ ဟိုတယ် (Nan Htike Thu Hotel)
              </p>
            </div>
            <p className="text-xs text-neutral-600 mt-0.5">
              ကမ်းနားလမ်း၊ မကွေးမြို့
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}