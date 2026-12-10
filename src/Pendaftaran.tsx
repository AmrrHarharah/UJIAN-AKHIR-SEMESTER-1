import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { pendaftaranSchema, type DataPendaftaran } from "./validasi";

const pilihanTools = ["VS Code", "Git/GitHub", "Figma", "Postman"] as const;

const kelasInput =
  "mt-1 w-full rounded border border-gray-300 bg-white px-3 py-2 text-gray-900 placeholder:text-gray-500 focus:border-gray-700 focus:outline-none";

const kelasError = "mt-1 text-sm font-medium text-gray-700";

export default function Pendaftaran() {
  const [hasil, setHasil] = useState<DataPendaftaran | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<DataPendaftaran>({
    resolver: zodResolver(pendaftaranSchema),
    mode: "onChange",
    defaultValues: {
      nama: "",
      nis: undefined,
      umur: undefined,
      jenisKelamin: undefined,
      bidangSertifikasi: undefined,
      tools: [],
      persetujuan: false,
    },
  });

  const onSubmit = (data: DataPendaftaran) => setHasil(data);

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-6 text-gray-900">
      <div className="mx-auto max-w-3xl">
        <header className="mb-6 space-y-2 text-center">
          <h1 className="max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
            Uji Sertifikasi Kompetensi IT Santri.
          </h1>
        </header>

        <form
          className="space-y-4 rounded border border-gray-300 bg-white p-4"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <div className="border-b border-gray-200 pb-3">
            <h2 className="text-lg font-bold text-gray-900">
              Formulir pendaftaran
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              Lengkapi semua bagian. Tombol kirim akan tersedia setelah data
              valid.
            </p>
          </div>

          <div className="rounded border border-gray-200 bg-gray-50 p-3">
            <label
              htmlFor="nama"
              className="text-sm font-semibold text-gray-800"
            >
              Nama lengkap
            </label>
            <input
              id="nama"
              type="text"
              autoComplete="name"
              placeholder="Contoh: Amr Harharah"
              className={kelasInput}
              aria-invalid={Boolean(errors.nama)}
              {...register("nama")}
            />
            {errors.nama && <p className={kelasError}>{errors.nama.message}</p>}
          </div>

          <div className="grid gap-4 rounded border border-gray-200 bg-white p-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="nis"
                className="text-sm font-semibold text-gray-800"
              >
                NIS
              </label>
              <input
                id="nis"
                type="number"
                min="100"
                step="1"
                inputMode="numeric"
                placeholder="Minimal 100"
                className={kelasInput}
                aria-invalid={Boolean(errors.nis)}
                {...register("nis", { valueAsNumber: true })}
              />
              {errors.nis && <p className={kelasError}>{errors.nis.message}</p>}
            </div>
            <div>
              <label
                htmlFor="umur"
                className="text-sm font-semibold text-gray-800"
              >
                Umur
              </label>
              <div className="relative">
                <input
                  id="umur"
                  type="number"
                  min="15"
                  max="20"
                  step="1"
                  inputMode="numeric"
                  placeholder="15–20 tahun"
                  className={kelasInput}
                  aria-invalid={Boolean(errors.umur)}
                  {...register("umur", { valueAsNumber: true })}
                />
              </div>
              {errors.umur && (
                <p className={kelasError}>{errors.umur.message}</p>
              )}
            </div>
          </div>

          <fieldset className="rounded border border-gray-200 bg-gray-50 p-3">
            <legend className="text-sm font-semibold text-gray-800">
              Jenis kelamin
            </legend>
            <div className="mt-3 flex flex-wrap gap-3">
              {(["Laki-laki", "Perempuan"] as const).map((jenisKelamin) => (
                <label
                  key={jenisKelamin}
                  className="flex cursor-pointer items-center gap-2 rounded border border-gray-300 bg-white px-3 py-2 text-sm hover:bg-gray-100"
                >
                  <input
                    type="radio"
                    value={jenisKelamin}
                    className="accent-black"
                    {...register("jenisKelamin")}
                  />
                  {jenisKelamin}
                </label>
              ))}
            </div>
            {errors.jenisKelamin && (
              <p className={kelasError}>{errors.jenisKelamin.message}</p>
            )}
          </fieldset>

          <div className="rounded border border-gray-200 bg-white p-3">
            <label
              htmlFor="bidangSertifikasi"
              className="text-sm font-semibold text-gray-800"
            >
              Bidang sertifikasi
            </label>
            <select
              id="bidangSertifikasi"
              className={kelasInput}
              defaultValue=""
              aria-invalid={Boolean(errors.bidangSertifikasi)}
              {...register("bidangSertifikasi")}
            >
              <option value="" disabled>
                Pilih bidang sertifikasi
              </option>
              <option value="Frontend Web">Frontend Web</option>
              <option value="Backend API">Backend API</option>
              <option value="UI/UX Design">UI/UX Design</option>
            </select>
            {errors.bidangSertifikasi && (
              <p className={kelasError}>{errors.bidangSertifikasi.message}</p>
            )}
          </div>

          <fieldset className="rounded border border-gray-200 bg-gray-50 p-3">
            <legend className="text-sm font-semibold text-gray-800">
              Tools yang dikuasai
            </legend>
            <p className="mt-1 text-sm text-gray-600">
              Pilih minimal satu tools.
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {pilihanTools.map((tool) => (
                <label
                  key={tool}
                  className="flex cursor-pointer items-center gap-3 rounded border border-gray-300 bg-white px-3 py-2 text-sm hover:bg-gray-100"
                >
                  <input
                    type="checkbox"
                    value={tool}
                    className="h-4 w-4 accent-black"
                    {...register("tools")}
                  />
                  {tool}
                </label>
              ))}
            </div>
            {errors.tools && (
              <p className={kelasError}>{errors.tools.message}</p>
            )}
          </fieldset>

          <div className="rounded border border-gray-200 bg-white p-3">
            <label className="flex cursor-pointer items-start gap-3 text-sm text-gray-800">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 shrink-0 accent-black"
                {...register("persetujuan")}
              />
              <span>
                Saya menyetujui dan bersedia mematuhi tata tertib pelaksanaan
                Uji Sertifikasi Kompetensi IT.
              </span>
            </label>
            {errors.persetujuan && (
              <p className={kelasError}>{errors.persetujuan.message}</p>
            )}
          </div>

          {isValid && (
            <button
              type="submit"
              className="rounded bg-black px-4 py-2 font-semibold text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400"
            >
              Kirim Pendaftaran
            </button>
          )}
        </form>

        {hasil && (
          <section
            aria-live="polite"
            className="mt-4 rounded border border-gray-300 bg-white p-4"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="font-bold text-gray-800">✓</span>
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Pendaftaran berhasil
                </h2>
                <p className="text-sm text-gray-600">
                  Berikut ringkasan data pendaftaran santri.
                </p>
              </div>
            </div>
            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              <Ringkasan label="Nama lengkap" nilai={hasil.nama} />
              <Ringkasan label="NIS" nilai={String(hasil.nis)} />
              <Ringkasan label="Umur" nilai={`${hasil.umur} tahun`} />
              <Ringkasan label="Jenis kelamin" nilai={hasil.jenisKelamin} />
              <Ringkasan
                label="Bidang sertifikasi"
                nilai={hasil.bidangSertifikasi}
              />
              <Ringkasan
                label="Tools dikuasai"
                nilai={hasil.tools.join(", ")}
              />
              <Ringkasan label="Persetujuan tata tertib" nilai="Disetujui" />
            </dl>
          </section>
        )}
      </div>
    </main>
  );
}

function Ringkasan({ label, nilai }: { label: string; nilai: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase text-gray-600">
        {label}
      </dt>
      <dd className="mt-1 font-medium text-gray-900">{nilai}</dd>
    </div>
  );
}
