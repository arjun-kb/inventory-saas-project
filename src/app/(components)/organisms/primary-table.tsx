import React from "react";
import { IProductList } from "../types/product-list.type";
import { DotSquareIcon, EllipsisVertical } from "lucide-react";

type IColumn<T> = {
  key: keyof T;
  label: string;
  sortable: boolean;
};
interface IPrimaryDataTableProps<T> {
  data: IProductList[];
  columns: IColumn<T>[];
  pageSize: number;
}
function PrimaryDataTable<T>({
  data,
  columns,
  pageSize,
}: IPrimaryDataTableProps<T>) {
  return (
    <div className="rounded-xl bg-white dark:bg-gray-700 shadow-xl w-full max-h-[90vh] overflow-y-scroll pb-5">
      <table className="p-5 w-full">
        <thead>
          <tr className="bg-amber-200 dark:bg-gray-900">
            <th className="p-5 text-center">id</th>
            <th className="p-5 text-center">title</th>
            <th className="p-5 text-center"> brand</th>
            <th className="p-5 text-center">category</th>
            <th className="p-5 text-center">stock</th>
            <th className="p-5 text-center">price</th>
            <th className="p-5 text-center">rating</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {data?.map((product) => (
            <tr key={product.id} className="">
              <td className="p-5 text-center">{product?.id}</td>
              <td className="p-5 text-center">{product?.title}</td>
              <td className="p-5 text-center">{product?.brand}</td>
              <td className="p-5 text-center">{product?.category}</td>
              <td className="p-5 text-center">{product?.stock}</td>
              <td className="p-5 text-center">{product?.price}</td>
              <td className="p-5 text-center">{product?.rating}</td>
              <td className="p-5 text-center flex items-center justify-center">
                <EllipsisVertical />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PrimaryDataTable;
