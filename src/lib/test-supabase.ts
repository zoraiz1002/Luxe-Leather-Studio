import { supabase } from "./supabase";

export const testConnection = async () => {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .limit(1);

  console.log("SUPABASE DATA:", data);
  console.log("SUPABASE ERROR:", error);
};