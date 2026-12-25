import { KONTAK } from "@/lib/data";

interface Props {
  label?: string;
  className?: string;
}

// Tombol penawaran kesehatan karyawan: langsung ke WhatsApp (tanpa server)
export default function PenawaranKesehatanModal({
  label = "Minta Penawaran Gratis",
  className = "",
}: Props) {
  const pesan = "Halo, saya ingin penawaran asuransi kesehatan karyawan.";
  return (
    <a
      href={`https://wa.me/${KONTAK.wa}?text=${encodeURIComponent(pesan)}`}
      target="_blank"
      rel="noopener noreferrer"
      className={
          "inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3 text-sm font-bold text-navy transition hover:-translate-y-0.5 hover:bg-gold2 hover:shadow-lg " +
          className
        }
    >
      {label}
    </a>
  );
}
