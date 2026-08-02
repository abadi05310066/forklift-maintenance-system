import { useEffect, useMemo, useState } from "react";

import PageHeader from "../../components/common/PageHeader";
import UsersToolbar from "./components/UsersToolbar";
import UsersTable from "./components/UsersTable";

import { useUserStore } from "./store/userStore";
import type { User } from "./types/user";

export default function UsersPage() {
  const { users, loadUsers } = useUserStore();

  const [search, setSearch] = useState("");

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const filteredUsers = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) return users;

    return users.filter(
      (user) =>
        user.fullName.toLowerCase().includes(keyword) ||
        user.username.toLowerCase().includes(keyword) ||
        user.employeeNo.toLowerCase().includes(keyword) ||
        user.email.toLowerCase().includes(keyword)
    );
  }, [users, search]);

  const handleAddUser = () => {
    console.log("Add User");
  };

  const handleView = (user: User) => {
    console.log("View", user);
  };

  const handleEdit = (user: User) => {
    console.log("Edit", user);
  };

  const handleDelete = (user: User) => {
    console.log("Delete", user);
  };

  return (
    <>
      <PageHeader
        title="إدارة المستخدمين"
        subtitle="إدارة المستخدمين والصلاحيات داخل النظام."
      />

      <UsersToolbar
        search={search}
        onSearchChange={setSearch}
        onAddUser={handleAddUser}
      />

      <UsersTable
        rows={filteredUsers}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </>
  );
}