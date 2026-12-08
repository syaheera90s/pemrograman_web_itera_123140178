"""
Latihan Mandiri 5: Polymorphism (Duck Typing)
Buat 3 class: NotifikasiEmail, NotifikasiSMS, dan NotifikasiWhatsApp
yang masing-masing memiliki method kirim(pesan, penerima).
Terapkan fungsi broadcast_pengumuman(daftar_channel, pesan).
"""


class NotifikasiEmail:
    """Kanal pengiriman notifikasi melalui Email."""

    def kirim(self, pesan: str, penerima: str) -> None:
        print(f"[EMAIL] Mengirim ke {penerima}: '{pesan}'")


class NotifikasiSMS:
    """Kanal pengiriman notifikasi melalui SMS."""

    def kirim(self, pesan: str, penerima: str) -> None:
        print(f"[SMS] Mengirim ke {penerima}: '{pesan}'")


class NotifikasiWhatsApp:
    """Kanal pengiriman notifikasi melalui WhatsApp."""

    def kirim(self, pesan: str, penerima: str) -> None:
        print(f"[WHATSAPP] Mengirim ke {penerima}: '{pesan}'")


def broadcast_pengumuman(daftar_channel: list, pesan: str) -> None:
    """Mengirim pesan siaran darurat ke seluruh kanal sekaligus (Polymorphism)."""
    print("=== Memulai Broadcast Pengumuman ===")
    for channel, penerima in daftar_channel:
        channel.kirim(pesan, penerima)
    print("=== Broadcast Selesai ===")


if __name__ == "__main__":
    channels = [
        (NotifikasiEmail(), "mahasiswa@itera.ac.id"),
        (NotifikasiSMS(), "081234567890"),
        (NotifikasiWhatsApp(), "+6281234567890"),
    ]
    broadcast_pengumuman(channels, "Peringatan: Server akan maintenance pukul 22.00 WIB.")
