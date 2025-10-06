'use server'

import "server-only"
import { searchRepositoryProps } from "@/types/searchRepository"

export async function searchRepositories(keywords?: string ): Promise<searchRepositoryProps> {
  if (!keywords) {
    keywords = 'Q' // [NOTE]:検索文字列が空の場合、デフォルトでQを設定。リポジトリを全件取得
  }
  const response = await fetch(
    `https://api.github.com/search/repositories?q=${keywords}`,
    {
      headers: {
        "Accept": "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28"
      }
    }
  )

  return response.json()
}