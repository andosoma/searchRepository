"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"

import { searchRepositories } from "@/app/api/searchRepository"
import { searchRepositoryProps } from "@/types/searchRepository"

const formSchema = z.object({
  repositoryName: z.string().min(1, {
    message: "リポジトリ名を入力してください",
  }),
})

export function SearchFormAndResult() {
  const [searchResult, setSearchResult] = useState<searchRepositoryProps | null>(null)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      repositoryName: "",
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const data = await searchRepositories(values.repositoryName)
    setSearchResult(data)
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 flex justify-between">
          <FormField
            control={form.control}
            name="repositoryName"
            render={({ field }) => (
              <FormItem className="w-[75%] mb-0">
                <FormControl>
                  <Input placeholder="リポジトリ名を入力してください" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit">検索</Button>
        </form>
      </Form>
      {/* 検索結果を表示 */}
      {searchResult && (
        <div className="mt-8">
          <ul>
            {searchResult.items?.map((repo: searchRepositoryProps["items"][number]) => (
              <li key={repo.id} className="mb-4">
                <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="underline">
                  {repo.full_name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}
