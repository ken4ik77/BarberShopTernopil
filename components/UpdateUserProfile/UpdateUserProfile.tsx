"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import css from "./UpdateUserProfile.module.css";

import { refreshMyProfile } from "@/services/users";
import { UserUpDateBody } from "@/types/users";
import { useAuthStore } from "@/stores/auth";

interface UserProfileData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
  createdAt: string;
}

interface ProfileFormInputs {
  firstName: string;
  lastName: string;
  phone: string;
}

const UpdateUserProfile = () => {
  const queryClient = useQueryClient();
  const user = useAuthStore((s) => s.user);

  // const { register, handleSubmit, reset } = useForm<ProfileFormInputs>();
  // useEffect(() => {
  //   if (user) {
  //     reset({
  //       firstName: user.firstName || "",
  //       lastName: user.lastName || "",
  //       phone: user.phone || "",
  //     });
  //   }
  // }, [user, reset]);

  const handleSubmit = async (formData: FormData) => { 
    const data = {
      firstName: formData.get("firstName") as string,
      lastName: formData.get("lastName") as string,
      email:formData.get("email") as string,
        phone: formData.get("phone") as string,
      role: formData.get("role") as string,
      createdAt: formData.get("createdAt") as string;
    }
  };

  const mutation = useMutation({
    mutationFn: (updateData: ProfileFormInputs) =>
      refreshMyProfile(updateData as unknown as UserUpDateBody),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["me"] });
      alert("Профіль успішно оновлено!");
    },
    onError: (error) => {
      console.error(error);
      alert("Сталася помилка при збереженні даних.");
    },
  });

  const onSubmit = (data: ProfileFormInputs) => {
    mutation.mutate(data);
  };

  const registrationDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("uk-UA", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "—";

  return (
    <div className={css.profileContainer}>
      <h2 className={css.profileTitle}>Мій профіль</h2>

      <form action={handleSubmit} className={css.profileForm}>
        <div className={css.inputGroup}>
          <label htmlFor="firstName">Ім’я</label>
          <input
            id="firstName"
            type="text"
            {...register("firstName", { required: true })}
          />
        </div>

        <div className={css.inputGroup}>
          <label htmlFor="lastName">Прізвище</label>
          <input
            id="lastName"
            type="text"
            {...register("lastName", { required: true })}
          />
        </div>

        <div className={css.inputGroup}>
          <label htmlFor="phone">Телефон</label>
          <input id="phone" type="tel" {...register("phone")} />
        </div>

        <div className={`${css.inputGroup} ${css.readonly}`}>
          <label>Email (не змінюється)</label>
          <input type="email" value={user?.email || ""} readOnly disabled />
        </div>

        <div className={`${css.inputGroup} ${css.readonly}`}>
          <label>Роль</label>
          <input type="text" value={user?.role || ""} readOnly disabled />
        </div>

        <div className={`${css.inputGroup} ${css.readonly}`}>
          <label>Дата реєстрації</label>
          <input type="text" value={registrationDate} readOnly disabled />
        </div>

        <button
          type="submit"
          className={css.saveButton}
          disabled={mutation.isPending}
        >
          {mutation.isPending ? "Збереження..." : "Зберегти зміни"}
        </button>
      </form>
    </div>
  );
};

export default UpdateUserProfile;
