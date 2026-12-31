import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { HolidayNotice } from "@/components/holiday-notice"
import { Footer } from "@/components/footer"

// Coordinates from the roadside station's official access map.
const googleMapEmbedUrl = "https://www.google.com/maps?q=37.5572992%2C139.8622974&z=17&output=embed"
const googleMapUrl = "https://www.google.com/maps/search/?api=1&query=37.5572992%2C139.8622974"

// 期限を過ぎた営業案内が残らないよう、1時間ごとに作り直す
export const revalidate = 3600

export const metadata: Metadata = {
  title: "お店への地図",
  description:
    "会津食のブランド館への地図。道の駅あいづ湯川・会津坂下内フードコート、福島県河沼郡湯川村大字佐野目字五丁ノ目78-1。",
  openGraph: {
    title: "お店への地図 | 会津食のブランド館",
    description: "会津食のブランド館への地図を表示します。",
  },
}

export default function StoreMapPage() {
  return (
    <div className="min-h-screen bg-stone-50">
      <Header />
      <HolidayNotice />

      <main className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-sm p-6 sm:p-10 lg:p-12">
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">お店への地図</h1>
              <p className="text-stone-600">
                道の駅あいづ湯川・会津坂下内フードコート「会津食のブランド館」
              </p>
              <p className="text-stone-600 mt-2">福島県河沼郡湯川村大字佐野目字五丁ノ目78-1</p>
            </div>

            <div className="overflow-hidden rounded-lg border border-stone-200 shadow-sm bg-stone-100">
              <iframe
                src={googleMapEmbedUrl}
                width="100%"
                height="520"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="会津食のブランド館 Google Map"
                className="block w-full"
              />
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
              <Link
                href={googleMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-amber-700 hover:bg-amber-800 text-white px-6 py-3 rounded-lg font-medium text-center transition-colors duration-200"
              >
                Google Mapsで開く
              </Link>
              <Link
                href="/access"
                className="inline-block bg-stone-700 hover:bg-stone-800 text-white px-6 py-3 rounded-lg font-medium text-center transition-colors duration-200"
              >
                アクセス情報を見る
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer showMapLink={false} />
    </div>
  )
}
