"use client";
import React from "react";
import "./absen.css";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
} from "@heroui/react";

interface Siswa {
  nis: number;
  name: string;
  major: string;
  class: string;
}

const data: Siswa[] = [
  { nis: 2901007, name: "Siswa Contoh", major: "RPL", class: "XI" },
  { nis: 2901008, name: "Andi", major: "RPL", class: "X" },
  { nis: 2901009, name: "Budi", major: "TKR", class: "XI" },
  { nis: 2901010, name: "Citra", major: "Mesin", class: "XII" },
];

const CustomRowsWithActionButton = () => {
  const [selectedJurusan, setSelectedJurusan] = React.useState<any>("all");
  const [selectedKelas, setSelectedKelas] = React.useState<any>("all");

  // simpan absensi
  const [absensi, setAbsensi] = React.useState<Record<number, string>>({});

  const handleAbsensiChange = (nis: number, status: string) => {
    setAbsensi((prev) => ({
      ...prev,
      [nis]: status,
    }));
  };

  // filter data sesuai jurusan & kelas
  const filteredData = React.useMemo(() => {
    return data.filter((siswa) => {
      const jurusanMatch =
        selectedJurusan === "all" || siswa.major === selectedJurusan;
      const kelasMatch =
        selectedKelas === "all" || siswa.class === selectedKelas;
      return jurusanMatch && kelasMatch;
    });
  }, [selectedJurusan, selectedKelas]);

  const handleSave = () => {
    console.log("Data Absensi:", absensi);
    alert("Absensi tersimpan! Lihat console untuk detail.");
  };

  return (
    <>
      <div className="mt-4 font-bold">
        <h1>Filter</h1>
      </div>

      <div className="flex flex-wrap gap-4 m-4 font-bold items-center">
        <div className="flex items-center gap-2">
          <h1>Jurusan :</h1>
          <Dropdown>
            <DropdownTrigger>
              <Button className="capitalize" variant="bordered">
                {selectedJurusan === "all" ? "Semua" : selectedJurusan}
              </Button>
            </DropdownTrigger>
            <DropdownMenu
              disallowEmptySelection
              aria-label="Pilih Jurusan"
              selectionMode="single"
              onSelectionChange={(keys) =>
                setSelectedJurusan(Array.from(keys)[0] || "all")
              }
            >
              <DropdownItem key="all">Semua</DropdownItem>
              <DropdownItem key="TKR">TKR</DropdownItem>
              <DropdownItem key="Tekstil">Tekstil</DropdownItem>
              <DropdownItem key="Mesin">Mesin</DropdownItem>
              <DropdownItem key="DGM">DGM</DropdownItem>
              <DropdownItem key="Elektronika">Elektronika</DropdownItem>
              <DropdownItem key="Mekatronika">Mekatronika</DropdownItem>
              <DropdownItem key="TJKT">TJKT</DropdownItem>
              <DropdownItem key="RPL">RPL</DropdownItem>
              <DropdownItem key="PSPT">PSPT</DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>

        <div className="flex items-center gap-2">
          <h1>Kelas :</h1>
          <Dropdown>
            <DropdownTrigger>
              <Button className="capitalize" variant="bordered">
                {selectedKelas === "all" ? "Semua" : selectedKelas}
              </Button>
            </DropdownTrigger>
            <DropdownMenu
              disallowEmptySelection
              aria-label="Pilih Kelas"
              selectionMode="single"
              onSelectionChange={(keys) =>
                setSelectedKelas(Array.from(keys)[0] || "all")
              }
            >
              <DropdownItem key="all">Semua</DropdownItem>
              <DropdownItem key="X">X</DropdownItem>
              <DropdownItem key="XI">XI</DropdownItem>
              <DropdownItem key="XII">XII</DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>
      </div>

      <div className="overflow-x-auto w-full">
        <table className="w-full border border-gray-300">
          <thead className="bg-(--background)">
            <tr>
              <th className="px-6 py-3 text-center text-sm font-bold border-b">
                NIS
              </th>
              <th className="px-6 py-3 text-center text-sm font-bold border-b">
                NAMA
              </th>
              <th className="px-6 py-3 text-center text-sm font-bold border-b">
                JURUSAN
              </th>
              <th className="px-6 py-3 text-center text-sm font-bold border-b">
                KELAS
              </th>
              <th className="px-6 py-3 text-center text-sm font-bold border-b">
                KETERANGAN
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((siswa) => (
              <tr key={siswa.nis}>
                <td className="px-6 py-4 text-center border-b">{siswa.nis}</td>
                <td className="px-6 py-4 text-center border-b">{siswa.name}</td>
                <td className="px-6 py-4 text-center border-b">{siswa.major}</td>
                <td className="px-6 py-4 text-center border-b">{siswa.class}</td>
                <td className="px-6 py-4 text-center border-b">
                  <Dropdown>
                    <DropdownTrigger>
                      <Button
                        className="capitalize"
                        variant="bordered"
                        size="sm"
                      >
                        {absensi[siswa.nis] || "Pilih"}
                      </Button>
                    </DropdownTrigger>
                    <DropdownMenu
                      selectionMode="single"
                      onSelectionChange={(keys) =>
                        handleAbsensiChange(
                          siswa.nis,
                          Array.from(keys)[0] as string
                        )
                      }
                    >
                      <DropdownItem key="Hadir">Hadir</DropdownItem>
                      <DropdownItem key="Izin">Izin</DropdownItem>
                      <DropdownItem key="Sakit">Sakit</DropdownItem>
                      <DropdownItem key="Alfa">Alfa</DropdownItem>
                    </DropdownMenu>
                  </Dropdown>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* tombol simpan */}
      <div className="flex justify-end m-4">
        <Button color="primary" onPress={handleSave}>
          Simpan Absen
        </Button>
      </div>
    </>
  );
};

export default CustomRowsWithActionButton;
