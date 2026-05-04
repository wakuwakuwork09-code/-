import { useState } from "react"

interface DescriptionProps {
  readonly views: string
  readonly publishedAt: string
}

const descriptionText = `チャンネル登録・高評価よろしくお願いします！
コメント欄で感想もお待ちしています。

▼ タイムスタンプ
0:00 オープニング
1:30 本編スタート
5:45 見どころ①
10:30 見どころ②
15:00 クライマックス
20:15 エンディング

▼ おすすめ動画
前回の動画もぜひチェックしてください！

▼ SNS
Twitter: @channel_official
Instagram: @channel_official
TikTok: @channel_official

▼ お仕事のご依頼
business@example.com

#YouTube #エンタメ #おすすめ`

export function Description({ views, publishedAt }: DescriptionProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div
      className="mt-3 bg-muted rounded-xl px-3 py-3 cursor-pointer text-sm"
      onClick={() => !expanded && setExpanded(true)}
    >
      <p className="font-medium">
        {views} 回視聴 · {publishedAt}
      </p>
      <p
        className={`mt-2 whitespace-pre-line ${expanded ? "" : "line-clamp-3"}`}
      >
        {descriptionText}
      </p>
      {expanded ? (
        <button
          className="font-medium mt-2 block"
          onClick={(e) => {
            e.stopPropagation()
            setExpanded(false)
          }}
        >
          一部を表示
        </button>
      ) : (
        <p className="font-medium mt-1">もっと見る</p>
      )}
    </div>
  )
}
