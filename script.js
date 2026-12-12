// Theme toggle and saved preference
const theme = document.getElementById("theme");
function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  theme.textContent = dark ? "Light mode" : "Dark mode";
}
try { setTheme(localStorage.getItem("inamigosTheme") === "dark"); } catch (error) { setTheme(false); }
theme.onclick = function () {
  const dark = !document.body.classList.contains("dark");
  setTheme(dark);
  try { localStorage.setItem("inamigosTheme", dark ? "dark" : "light"); } catch (error) { /* Storage may be unavailable. */ }
};

// Search project cards
const search = document.getElementById("projectSearch");
search.oninput = function () {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  document.querySelectorAll(".project").forEach(function (project) {
    const match = project.textContent.toLowerCase().includes(query);
    project.hidden = !match;
    if (match) count++;
  });
  document.getElementById("searchStatus").textContent = count + " projects found";
};

// Volunteer demonstration (no data collection)
const form = document.getElementById("volunteerForm");
const status = document.getElementById("joinStatus");
const volunteer = document.getElementById("volunteer");
volunteer.onclick = function () {
  form.hidden = !form.hidden;
  volunteer.setAttribute("aria-expanded", String(!form.hidden));
  if (!form.hidden) document.getElementById("volName").focus();
};
form.onsubmit = function (event) {
  event.preventDefault();
  if (!document.getElementById("volName").value.trim()) {
    status.textContent = "Please enter a name.";
    return;
  }
  status.textContent = "Demo completed successfully. No registration was sent.";
  form.reset();
  form.hidden = true;
  volunteer.setAttribute("aria-expanded", "false");
};
document.getElementById("support").onclick = function () {
  status.textContent = "Explore our projects to learn about the causes. This demo does not accept donations.";
  document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
};
document.getElementById("share").onclick = async function () {
  try {
    if (!navigator.clipboard || !location.protocol.startsWith("http")) throw new Error("Unavailable");
    await navigator.clipboard.writeText(location.href.split("#")[0]);
    status.textContent = "Page link copied!";
  } catch (error) {
    status.textContent = "Open the hosted website and copy its address to share it.";
  }
};

// Back to top
const backTop = document.getElementById("backTop");
window.addEventListener("scroll", function () {
  backTop.hidden = window.scrollY < 300;
});
backTop.onclick = function () { window.scrollTo({ top: 0, behavior: "smooth" }); };
