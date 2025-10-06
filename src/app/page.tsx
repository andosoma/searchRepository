'use server'

import { Header } from "@/components/header"
import { SearchFormAndResult } from "@/features/searchFormAndResult"

export default async function Home() {

  return (
    <>
      <Header />
      <main>
        <div className="w-80 mx-auto mb-10">
          <SearchFormAndResult />
        </div>
        
      </main>
    </>
  )
}
