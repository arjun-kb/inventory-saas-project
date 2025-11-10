"use client";

import PrimaryDataTable from "./(components)/organisms/primary-table";
import { useGetAllProductsQuery } from "./queries/product-list.services";

export default function Home() {
  const { data, isError, isLoading } = useGetAllProductsQuery();

  if (isError) {
    throw new Error("Something went wrong! fetching data has error.");
  }
  if (isLoading) return <div>Loading....</div>;

  return (
    <div className="flex item center justify-center container max-h-[90vh] overflow-hidden">
      <PrimaryDataTable data={data?.data?.products} columns={[]} pageSize={1} />
    </div>
  );
}
