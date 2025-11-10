import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useCallback } from "react";

export function useGetAllProductsQuery() {
  const queryKey = ["all products"];
  const queryFn = useCallback(() => {
    return axios.get(`https://dummyjson.com/products`);
  }, []);

  return useQuery({
    queryKey,
    queryFn,
  });
}
