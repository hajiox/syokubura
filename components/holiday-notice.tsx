// 年末年始の営業案内。1月4日0時（日本時間）を過ぎると表示されなくなる。
const HIDE_AFTER = new Date("2027-01-04T00:00:00+09:00").getTime()

export function HolidayNotice() {
  if (Date.now() >= HIDE_AFTER) return null

  return (
    <section aria-label="年末年始の営業のお知らせ" className="bg-amber-50 border-b border-amber-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center text-stone-800">
        <p className="font-bold text-amber-800">年末年始の営業のお知らせ</p>
        <p className="mt-1 text-lg font-medium">
          <span className="inline-block">年内は12月31日（木）まで。</span>
          <span className="inline-block">新年は1月2日（土）から営業します。</span>
        </p>
      </div>
    </section>
  )
}
