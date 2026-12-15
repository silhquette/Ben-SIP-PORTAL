import { DataTable } from "./patient-data-table";

import data from "./../_data/patient-data.json"

function Header({ className }: { className?: string }) {
  return (
    <div className={`my-4 px-4 lg:px-6 ` + className}>
      <h1 className="text-2xl font-semibold">Data Pasien</h1>
      <p className='text-gray-500 leading-6'>Ini adalah module untuk mengelola data pasien terdaftar</p>
    </div>
  );
}

export default function PatientPage() {
    return (
        <>
            <Header />
            <DataTable data={ data } />
        </>
    );
};
