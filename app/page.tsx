import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { HeroCarousel } from "@/components/hero-carousel"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-stone-50">
      <Header />

      <HeroCarousel />

      <section className="py-16 bg-gradient-to-br from-amber-50 to-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mb-6">
              会津がまるごと味わえる
              <br />
              <span className="text-amber-800">フードコート</span>
            </h2>
            <p className="text-xl text-stone-600 mb-4 max-w-3xl mx-auto">
              会津三大ラーメン・会津ソースカツ丼・会津トマトカレー
              <br />
              そう、ここは会津食がまるごと味わえるフードコート
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/sandai" className="block">
            <div className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <Image
                src="/images/new-ramen-banner.jpg"
                alt="会津三大ラーメン - 喜多方ラーメン、会津山塩ラーメン、西会津味噌ラーメン"
                width={1200}
                height={300}
                className="w-full h-auto hover:scale-105 transition-transform duration-300"
              />
            </div>
          </Link>

          <a
            href="/nishiaizumiso"
            className="mt-6 flex items-center gap-4 sm:gap-8 rounded-lg bg-[#1c1410] px-5 sm:px-10 py-4 text-white shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <Image
              src="/nishiaizumiso/img/trophy.webp"
              alt=""
              width={293}
              height={1500}
              className="h-28 sm:h-32 w-auto shrink-0"
            />
            <span className="min-w-0 flex-1">
              <span className="block text-sm sm:text-lg font-bold">福島のうまいもんNo.1決定戦</span>
              <span className="block text-3xl sm:text-5xl font-black leading-tight text-[#e8a733]">二連覇</span>
              <span className="mt-1 block text-base sm:text-xl font-bold">西会津味噌ラーメンとは</span>
            </span>
            <span aria-hidden="true" className="shrink-0 text-2xl sm:text-3xl">
              →
            </span>
          </a>
        </div>
      </section>

      <section className="py-12 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center bg-blue-50 p-6 rounded-lg border border-blue-200 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">美</span>
              </div>
              <h3 className="text-lg font-semibold text-blue-800 mb-2">美味しい</h3>
              <p className="text-blue-700 text-sm">
                会津の料理を知り尽くした職人が手作り。フードコートでよくある出来合いもの温め直して提供するものとは味が違います。
              </p>
            </div>

            <div className="text-center bg-green-50 p-6 rounded-lg border border-green-200 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">安</span>
              </div>
              <h3 className="text-lg font-semibold text-green-800 mb-2">reasonable</h3>
              <p className="text-green-700 text-sm">
                食のブランド館の料理は非常にリーズナブル。自社食品加工施設にて大量仕入れ、大量製造する事で極限までコストを下げています。
              </p>
            </div>

            <div className="text-center bg-orange-50 p-6 rounded-lg border border-orange-200 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">早</span>
              </div>
              <h3 className="text-lg font-semibold text-orange-800 mb-2">早い</h3>
              <p className="text-orange-700 text-sm">
                フードコートの利点を生かし、スピーディーに提供する事を心がけています。お客様を可能な限りお待たせしないようスタッフ一同努力して参ります。
              </p>
            </div>

            <div className="text-center bg-purple-50 p-6 rounded-lg border border-purple-200 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">持</span>
              </div>
              <h3 className="text-lg font-semibold text-purple-800 mb-2">テイクアウト</h3>
              <p className="text-purple-700 text-sm">
                ソースカツ丼、カレーライスなどはテイクアウトも賜っております。美味しいお裾分けにも是非ご活用下さい。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-stone-800 mb-4">冬のおすすめ定食</h2>
            <p className="text-stone-600">ご飯大盛無料。各税込1,090円です。</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <Image
                src="/images/karaage-teishoku.jpeg"
                alt="デカ盛り唐揚げ定食"
                width={600}
                height={800}
                className="w-full h-auto"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-stone-800 mb-2">デカ盛り唐揚げ定食</h3>
                <p className="text-amber-700 text-xl font-bold">税込1,090円</p>
                <p className="text-stone-600 mt-2">ご飯大盛無料</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <Image
                src="/images/motsu-itame-teishoku.jpeg"
                alt="デカ盛りモツ炒め定食"
                width={600}
                height={800}
                className="w-full h-auto"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-stone-800 mb-2">デカ盛りモツ炒め定食</h3>
                <p className="text-amber-700 text-xl font-bold">税込1,090円</p>
                <p className="text-stone-600 mt-2">ご飯大盛無料</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-stone-800 mb-4">メニューギャラリー</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="relative h-56 overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300">
              <Image
                src="/images/katsudon-set.jpeg"
                alt="ソースカツ丼セット"
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="relative h-56 overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300">
              <Image
                src="/images/takeout-katsudon.jpeg"
                alt="テイクアウトソースカツ丼"
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="relative h-56 overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300">
              <Image
                src="/images/ramen-mini-katsudon.jpeg"
                alt="ラーメンとミニカツ丼のセット"
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="relative h-56 overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300">
              <Image
                src="/images/curry-hamburg.jpeg"
                alt="カレーとハンバーグ"
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="relative h-56 overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300">
              <Image
                src="/images/stir-fry.jpeg"
                alt="野菜炒め"
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="relative h-56 overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300">
              <Image
                src="/images/karaage-set.jpeg"
                alt="唐揚げ定食"
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="relative h-56 overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300">
              <Image
                src="/images/stir-fry-set.jpeg"
                alt="野菜炒め定食"
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="relative h-56 overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300">
              <Image
                src="/images/winter-two-menus.jpg"
                alt="デカ盛り唐揚げ定食とデカ盛りモツ炒め定食"
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      <a
        href="https://www.aizubrandhall.com/"
        target="_blank"
        rel="noopener"
        data-shop-position="purchase"
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, maxWidth: 850, margin: "16px auto 24px", padding: "15px 20px", borderRadius: 12, background: "#00634c", color: "#fff", lineHeight: 1.55, textAlign: "left", textDecoration: "none" }}
      >
        <span>
          <strong style={{ display: "block", color: "#fff", fontSize: 17 }}>公式オンラインショップで見る</strong>
          <span style={{ display: "block", color: "#effff9", fontSize: 14 }}>会津の味をご自宅で　ラーメン・チャーシューなどのお取り寄せ</span>
        </span>
        <span aria-hidden="true" style={{ fontSize: 23 }}>→</span>
      </a>
      <Footer />
    </div>
  )
}
