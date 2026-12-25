import { RoleDataTable } from "./role-data-table"
import { getRoles, type Role } from "@/lib/data/roles"
import { getPermissions, type Permission } from "@/lib/data/permissions"

export default async function RolePage() {
  const [roles, permissions]: [Role[], Permission[]] = await Promise.all([
    getRoles(),
    getPermissions(),
  ])

  return (
    <>
      <div className="my-4 px-4 lg:px-6">
        <h1 className="text-2xl font-semibold">Role</h1>
        <p className="leading-6 text-gray-500">Ini adalah module untuk mengelola role</p>
      </div>
      <RoleDataTable data={roles} permissions={permissions} />
    </>
  )
}
