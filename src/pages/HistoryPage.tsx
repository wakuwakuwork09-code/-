import { Search, MoreVertical, CircleCheck, Trash2, Pause } from "lucide-react"
import { Link } from "react-router-dom"
import { videos } from "@/data/videos"

const descriptions: readonly string[] = [
  "71畳のリビング、15mの室内温水プール、230㎡の中庭…まさにYouTubeドリームの豪邸ツアー。",
  "原作小説の世界観を映像化したMV。公開から累計3億再生を突破した大ヒット楽曲。",
  "過去最大サイズの天然本マグロを豪快にさばく！大トロ・中トロの刺身盛りは圧巻です。",
  "東海オンエアハウスで進化版サイレント鬼ごっこ。声を出したら即脱落の緊張感がすごい。",
  "100円の最弱装備 vs 100億円の最強装備でエンダードラゴン討伐対決！結末は予想外。",
  "試作1000回を超えた究極のカルボナーラ。濃厚なのに重くない絶品レシピを完全公開。",
  "親知らず抜歯後のNICOが面白すぎて、RIHOが笑いを堪えきれない神回。",
  "両学長の書籍「お金の大学」を中田敦彦が徹底解説。貯める力・稼ぐ力・増やす力の基本。",
  "2024年シーズン、ドジャース大谷翔平の全58本塁打をノーカットで振り返る。",
  "口に牛乳を含んだ状態でヒカキンさんの面白動画を視聴。我慢できるか限界チャレンジ。",
]

const historyEntries = videos.slice(0, 10).map((video, i) => ({
  ...video,
  description: descriptions[i],
}))

const sections = [
  { label: "今日", entries: historyEntries.slice(0, 4) },
  { label: "昨日", entries: historyEntries.slice(4, 7) },
  { label: "先週", entries: historyEntries.slice(7, 10) },
] as const

const sidebarItems = [
  { label: "再生履歴", active: true },
  { label: "コミュニティ", active: false },
  { label: "ライブチャット", active: false },
] as const

export function HistoryPage() {
  return (
    <div className="flex gap-8 px-6 pb-8">
      <div className="flex-1 max-w-[900px]">
        <div className="py-4">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="再生履歴を検索"
              className="w-full h-10 pl-10 pr-4 rounded-full bg-muted text-sm outline-none focus:ring-1 focus:ring-foreground"
            />
          </div>
        </div>

        {sections.map((section) => (
          <div key={section.label}>
            <h2 className="text-lg font-medium mt-6 mb-4">{section.label}</h2>
            <div className="space-y-4">
              {section.entries.map((entry) => (
                <Link
                  key={entry.id}
                  to={`/watch/${entry.id}`}
                  className="flex gap-4 group cursor-pointer rounded-lg"
                >
                  <div className="relative w-60 aspect-video rounded-xl overflow-hidden bg-muted shrink-0">
                    <img
                      src={entry.thumbnail}
                      alt={entry.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-medium px-1.5 py-0.5 rounded">
                      {entry.duration}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0 py-1">
                    <h3 className="text-base font-medium line-clamp-2">
                      {entry.title}
                    </h3>
                    <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                      <span className="hover:text-foreground">
                        {entry.channelName}
                      </span>
                      {entry.verified && (
                        <CircleCheck className="h-3.5 w-3.5" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {entry.views} 回視聴 · {entry.publishedAt}
                    </p>
                    <p className="text-sm text-muted-foreground line-clamp-1 mt-1">
                      {entry.description}
                    </p>
                  </div>
                  <button
                    onClick={(e) => e.preventDefault()}
                    className="opacity-0 group-hover:opacity-100 h-8 w-8 flex items-center justify-center rounded-full hover:bg-muted shrink-0 self-start mt-1 transition-opacity"
                  >
                    <MoreVertical className="h-5 w-5" />
                  </button>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      <aside className="w-[300px] shrink-0 hidden lg:block pt-4">
        <h3 className="font-medium mb-3">履歴データの種類</h3>
        <nav className="space-y-1">
          {sidebarItems.map((item) => (
            <button
              key={item.label}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                item.active
                  ? "bg-muted font-medium"
                  : "hover:bg-muted text-muted-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="border-t mt-4 pt-4 space-y-1">
          <button className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm hover:bg-muted text-muted-foreground">
            <Trash2 className="h-4 w-4" />
            すべての再生履歴を削除
          </button>
          <button className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm hover:bg-muted text-muted-foreground">
            <Pause className="h-4 w-4" />
            再生履歴を一時停止
          </button>
        </div>
      </aside>
    </div>
  )
}
