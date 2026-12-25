import { PermissionDataTable } from "./permission-data-table"
import { getPermissions, type Permission } from "@/lib/data/permissions"

export default async function PermissionPage() {
  const permissions: Permission[] = await getPermissions()

  return (
    <>
      <div className="my-4 px-4 lg:px-6">
        <h1 className="text-2xl font-semibold">Permissions</h1>
        <p className="leading-6 text-gray-500">Ini adalah module untuk mengelola permission</p>
      </div>
      <PermissionDataTable data={permissions} />
    </>
  )
}
