import { UserDataTable } from "./user-data-table"
import { getRoles, type Role } from "@/lib/data/roles"
import { getUsers, type User } from "@/lib/data/users"

export default async function UserPage() {
  const [data, roles]: [User[], Role[]] = await Promise.all([
    getUsers(),
    getRoles(),
  ])

  return (
    <>
      <div className="my-4 px-4 lg:px-6">
        <h1 className="text-2xl font-semibold">Data User</h1>
        <p className="leading-6 text-gray-500">Ini adalah module untuk mengelola data user</p>
      </div>
      <UserDataTable data={data} roles={roles} />
    </>
  )
}
