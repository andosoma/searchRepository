import { Avatar, AvatarImage } from "@/components/ui/avatar"

export function Card(
  id: number,
  avatarUrl: string,
  repositoryName: string,
) {
  return (
    <a href={`/${id}`} target="_blank" rel="noreferrer" className="w-full">
      <div className="p-4 border rounded hover:shadow transition-shadow">
        <div className="flex items-center mb-2">
          <Avatar className="w-10 h-10 mr-3">
            <AvatarImage src={avatarUrl} />
          </Avatar>
          <h3 className="text-sm font-medium">{repositoryName}</h3>
        </div>
      </div>
    </a>
  )
}