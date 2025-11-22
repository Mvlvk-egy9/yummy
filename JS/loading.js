export function showMainLoading() {
    const loader = document.getElementById("mainLoading");
    if (loader) loader.classList.remove("d-none");
}
export function hideMainLoading() {
    const loader = document.getElementById("mainLoading");
    if (loader) loader.classList.add("d-none");
}