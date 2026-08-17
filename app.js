const tools = [
  { name: "ChatGPT", category: "Writing", desc: "Advanced AI chatbot for writing, ideation, and reasoning.", url: "https://chatgpt.com" },
  { name: "GitHub Copilot", category: "Coding", desc: "AI pair programmer that auto-completes code in editor.", url: "https://github.com/features/copilot" },
  { name: "Agent QA", category: "Coding", desc: "Source-available CLI and MCP server for testing AI agents across browser and mobile workflows.", url: "https://github.com/vostride/agent-qa" },
  { name: "Midjourney", category: "Image", desc: "Generates high-quality images from text descriptions.", url: "https://midjourney.com" },
  { name: "Claude AI", category: "Writing", desc: "Powerful AI assistant for coding, writing, and analysis.", url: "https://claude.ai" },
  { name: "Notion AI", category: "Productivity", desc: "Notes and workspace assistant powered by AI.", url: "https://notion.so" },
  { name: "v0.dev", category: "Coding", desc: "Generates UI components using simple prompts.", url: "https://v0.dev" }
];

let selectedCategory = "All";

function displayTools(toolsToRender) {
  const container = document.getElementById("toolsGrid");
  container.innerHTML = "";

  if (toolsToRender.length === 0) {
    container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #94a3b8;">No tools found.</p>`;
    return;
  }

  toolsToRender.forEach(tool => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <span class="card-tag">${tool.category}</span>
      <h3>${tool.name}</h3>
      <p>${tool.desc}</p>
      <a href="${tool.url}" target="_blank">Visit Tool ↗</a>
    `;
    container.appendChild(card);
  });
}

function filterCategory(cat) {
  selectedCategory = cat;
  
  document.querySelectorAll(".cat-btn").forEach(btn => {
    btn.classList.toggle("active", btn.innerText === cat);
  });

  applyFilters();
}

document.getElementById("searchInput").addEventListener("input", applyFilters);

function applyFilters() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  
  const filtered = tools.filter(tool => {
    const matchesCategory = selectedCategory === "All" || tool.category === selectedCategory;
    const matchesSearch = tool.name.toLowerCase().includes(query) || tool.desc.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  displayTools(filtered);
}

// Initial Render
displayTools(tools);