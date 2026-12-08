"""
Latihan Mandiri 6: Abstract Class (Interface File Storage Service)
Buat abstract class FileStorage(ABC) dengan abstract method upload_file(nama_file, data_bytes)
dan download_file(nama_file). Implementasikan LocalDiskStorage dan CloudStorage.
"""

from abc import ABC, abstractmethod


class FileStorage(ABC):
    """Abstract class sebagai kontrak layanan penyimpanan file."""

    @abstractmethod
    def upload_file(self, nama_file: str, data_bytes: bytes) -> None:
        """Mengunggah file ke media penyimpanan."""
        pass

    @abstractmethod
    def download_file(self, nama_file: str) -> bytes:
        """Mengunduh file dari media penyimpanan."""
        pass


class LocalDiskStorage(FileStorage):
    """Implementasi penyimpanan pada disk lokal (simulasi)."""

    def __init__(self, folder_lokal: str = "./local_storage"):
        self.folder_lokal = folder_lokal
        self._penyimpanan: dict[str, bytes] = {}

    def upload_file(self, nama_file: str, data_bytes: bytes) -> None:
        self._penyimpanan[nama_file] = data_bytes
        print(f"[LocalDisk] '{nama_file}' ({len(data_bytes)} bytes) disimpan ke {self.folder_lokal}.")

    def download_file(self, nama_file: str) -> bytes:
        data = self._penyimpanan.get(nama_file, b"")
        print(f"[LocalDisk] Mengunduh '{nama_file}' dari {self.folder_lokal}.")
        return data


class CloudStorage(FileStorage):
    """Implementasi penyimpanan pada server cloud (simulasi)."""

    def __init__(self, bucket_name: str = "itera-bucket"):
        self.bucket_name = bucket_name
        self._cloud_data: dict[str, bytes] = {}

    def upload_file(self, nama_file: str, data_bytes: bytes) -> None:
        self._cloud_data[nama_file] = data_bytes
        print(f"[CloudStorage] '{nama_file}' ({len(data_bytes)} bytes) diunggah ke bucket '{self.bucket_name}'.")

    def download_file(self, nama_file: str) -> bytes:
        data = self._cloud_data.get(nama_file, b"")
        print(f"[CloudStorage] Mengunduh '{nama_file}' dari bucket '{self.bucket_name}'.")
        return data


if __name__ == "__main__":
    local = LocalDiskStorage()
    cloud = CloudStorage("paw-pertemuan5")

    local.upload_file("catatan.txt", b"Belajar Python OOP")
    print("Isi lokal:", local.download_file("catatan.txt"))

    cloud.upload_file("laporan.pdf", b"%PDF-1.4 dummy content")
    print("Isi cloud:", cloud.download_file("laporan.pdf"))
