"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { getPlaceById } from "@/lib/store";

const categoryColors: Record<string, string> = {
  '咖啡': 'bg-amber-100 text-amber-800',
  '徒步': 'bg-emerald-100 text-emerald-800',
  '古镇': 'bg-orange-100 text-orange-800',
  '露营': 'bg-sky-100 text-sky-800',
  '书店': 'bg-indigo-100 text-indigo-800',
  '美术馆': 'bg-purple-100 text-purple-800',
  '农场': 'bg-lime-100 text-lime-800',
  '其他': 'bg-gray-100 text-gray-800',
}

export default function PlaceContent() {
  const { id } = useParams<{ id: string }>();
  const place = getPlaceById(id);

  if (!place) {
    return (
      <div className="px-4 pt-20 text-center">
        <p className="text-stone-500">目的地不存在或已下架</p>
        <Link href="/" className="text-green-600 underline mt-2 inline-block">
          回到首页
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-12">
      {/* Back button */}
      <div className="px-4 pt-4 pb-2">
        <Link href="/" className="text-sm text-stone-500 hover:text-stone-800 inline-flex items-center gap-1">
          ← 返回
        </Link>
      </div>

      {/* Hero image */}
      <div className="aspect-[4/3] bg-stone-100 relative">
        <img
          src={place.images[0]}
          alt={place.title}
          className="w-full h-full object-cover"
        />
        <span className={`absolute top-4 left-4 text-sm px-3 py-1 rounded-full font-medium ${categoryColors[place.category] || 'bg-gray-100 text-gray-800'}`}>
          {place.category}
        </span>
      </div>

      {/* Content */}
      <div className="px-4">
        {/* Title */}
        <h1 className="text-xl font-bold mt-5 mb-1">{place.title}</h1>
        <p className="text-sm text-stone-500 leading-relaxed">{place.description}</p>

        {/* Quick info */}
        <div className="grid grid-cols-2 gap-3 mt-5">
          <InfoItem label="距离" value={place.distance} />
          <InfoItem label="交通" value={place.transport} />
          <InfoItem label="耗时" value={place.duration} />
          <InfoItem label="预算" value={place.budget} />
          <div className="col-span-2 bg-stone-100 rounded-lg p-3">
            <span className="text-xs text-stone-400">适合一个人去</span>
            <div className="text-lg mt-0.5">{"⭐".repeat(place.suitableAlone)}{"☆".repeat(5 - place.suitableAlone)}</div>
          </div>
        </div>

        {/* Author note */}
        <div className="mt-6 bg-green-50 border border-green-100 rounded-xl p-4">
          <p className="text-xs text-green-600 font-semibold uppercase tracking-wider mb-2">亲测体验</p>
          <p className="text-sm text-stone-700 leading-relaxed">{place.authorNote}</p>
        </div>

        {/* Recommended itinerary */}
        <div className="mt-6">
          <h2 className="text-sm font-semibold text-stone-400 uppercase tracking-wider mb-2">推荐行程</h2>
          <p className="text-sm text-stone-700 leading-relaxed">{place.recommended}</p>
        </div>

        {/* Tips */}
        <div className="mt-6">
          <h2 className="text-sm font-semibold text-stone-400 uppercase tracking-wider mb-2">实用建议</h2>
          <ul className="space-y-1.5">
            {place.tips.map((tip, i) => (
              <li key={i} className="text-sm text-stone-600 flex items-start gap-2">
                <span className="text-stone-300 mt-0.5">·</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>

        {/* Pros & Cons */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          <div>
            <h2 className="text-sm font-semibold text-stone-400 uppercase tracking-wider mb-2">优点</h2>
            <ul className="space-y-1">
              {place.pros.map((item, i) => (
                <li key={i} className="text-sm text-green-700 flex items-center gap-1.5">
                  <span>+</span> {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-stone-400 uppercase tracking-wider mb-2">缺点</h2>
            <ul className="space-y-1">
              {place.cons.map((item, i) => (
                <li key={i} className="text-sm text-red-600 flex items-center gap-1.5">
                  <span>-</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Address */}
        <div className="mt-6 pt-4 border-t border-stone-200">
          <p className="text-xs text-stone-400">📍 地址</p>
          <p className="text-sm text-stone-700 mt-0.5">{place.address}</p>
        </div>

        {/* Share hint */}
        <div className="mt-8 bg-stone-100 rounded-xl p-4 text-center">
          <p className="text-sm text-stone-600">觉得有用？分享给朋友</p>
          <p className="text-xs text-stone-400 mt-1">复制链接发到小红书/朋友圈</p>
        </div>
      </div>
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-stone-100 rounded-lg p-3">
      <p className="text-xs text-stone-400">{label}</p>
      <p className="text-sm font-medium text-stone-700 mt-0.5">{value}</p>
    </div>
  );
}
