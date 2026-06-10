import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createUser, deleteUser, getUsers, toggleUserBlock, updateUser } from "./api";

export const usersKeys = {
  all: ["users"] as const,
  list: (q: string, page: number, limit: number) => ["users", { q, page, limit }] as const,
};

export function useUsers(q: string, page: number, limit = 8) {
  return useQuery({
    queryKey: usersKeys.list(q, page, limit),
    queryFn: () => getUsers(q, page, limit),
    placeholderData: (prev) => prev,
  });
}

export function useCreateUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => createUser(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: usersKeys.all }),
  });
}

export function useUpdateUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => updateUser(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: usersKeys.all }),
  });
}

export function useDeleteUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteUser(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: usersKeys.all }),
  });
}

export function useToggleUserBlock() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, is_blocked }: { id: number; is_blocked: boolean }) => toggleUserBlock(id, is_blocked),
    onSuccess: () => qc.invalidateQueries({ queryKey: usersKeys.all }),
  });
}
