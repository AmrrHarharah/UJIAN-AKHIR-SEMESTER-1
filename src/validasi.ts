import { z } from "zod";

export const pendaftaranSchema = z.object({
  nama: z
    .string()
    .trim()
    .min(3, "Nama lengkap wajib diisi minimal 3 karakter."),
  nis: z
    .number({ error: "NIS wajib diisi dengan angka." })
    .min(100, "NIS minimal bernilai 100."),
  umur: z
    .number({ error: "Umur wajib diisi dengan angka." })
    .int("Umur harus berupa angka bulat.")
    .min(15, "Umur minimal 15 tahun.")
    .max(20, "Umur maksimal 20 tahun."),
  jenisKelamin: z.enum(["Laki-laki", "Perempuan"], {
    error: "Silakan pilih jenis kelamin.",
  }),
  bidangSertifikasi: z.enum(["Frontend Web", "Backend API", "UI/UX Design"], {
    error: "Silakan pilih bidang sertifikasi.",
  }),
  tools: z
    .array(z.enum(["VS Code", "Git/GitHub", "Figma", "Postman"]))
    .min(1, "Silakan pilih minimal satu tools."),
  persetujuan: z
    .boolean()
    .refine((setuju) => setuju, "Persetujuan tata tertib wajib dicentang."),
});

export type DataPendaftaran = z.infer<typeof pendaftaranSchema>;
