
const SUPABASE_URL = "https://jsanjgsmmnebtiuxlhww.supabase.co";
const SUPABASE_KEY = "sb_publishable_AxTWdJVHigCL1eZ0Y1KVdA_MUDI_7lD";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

async function testConnection() {
  const { data, error } = await supabaseClient
    .from("listings")
    .select("id")
    .limit(1);

  if (error) {
    console.error("Ошибка подключения:", error.message);
  } else {
    console.log("AQLONS: связь с базой данных работает!");
  }
}

testConnection();
