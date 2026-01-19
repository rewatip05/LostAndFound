// Supabase project details
const SUPABASE_URL = "https://yxpecixvxmuilctzsomh.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl4cGVjaXh2eG11aWxjdHpzb21oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg3NjE1NzIsImV4cCI6MjA4NDMzNzU3Mn0.xkKzUjWqWR01BsCXN48gQaKWqjAkEheL4ZyDnd5dVXg";

// Create client (IMPORTANT FIX)
const supabaseClient = supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

// Load pending posts
async function loadPosts() {
  const { data, error } = await supabaseClient
    .from("posts")
    .select("*")
    .eq("status", "pending");

  if (error) {
    console.error(error);
    alert(error.message);
    return;
  }

  const list = document.getElementById("posts");
  list.innerHTML = "";

  if (data.length === 0) {
    list.innerHTML = "<li>No pending posts</li>";
    return;
  }

  data.forEach(post => {
    const li = document.createElement("li");

    li.innerHTML = `
      <b>${post.item_name}</b><br>
      Type: ${post.type}<br>
      Description: ${post.description}<br>
      Location: ${post.location}<br><br>

      <button onclick="approvePost(${post.id})">Approve</button>
      <button onclick="rejectPost(${post.id})">Reject</button>
      <button onclick="deletePost(${post.id})">Delete</button>
      <hr>
    `;

    list.appendChild(li);
  });
}

// Approve
async function approvePost(id) {
  await supabaseClient
    .from("posts")
    .update({ status: "approved" })
    .eq("id", id);

  loadPosts();
}

// Reject
async function rejectPost(id) {
  await supabaseClient
    .from("posts")
    .update({ status: "rejected" })
    .eq("id", id);

  loadPosts();
}

// Delete
async function deletePost(id) {
  await supabaseClient
    .from("posts")
    .delete()
    .eq("id", id);

  loadPosts();
}

// Initial load
loadPosts();
