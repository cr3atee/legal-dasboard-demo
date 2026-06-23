export function initSidebarCollapse() {
  const saved = localStorage.getItem('legal-dashboard-sidebar-collapsed');
  setSidebarCollapsed(saved === '1');

  document.querySelector('#sidebarCollapseBtn')?.addEventListener('click', () => {
    const collapsed = !document.body.classList.contains('sidebar-collapsed');
    setSidebarCollapsed(collapsed);
    localStorage.setItem('legal-dashboard-sidebar-collapsed', collapsed ? '1' : '0');
  });
}

export function setSidebarCollapsed(collapsed) {
  document.body.classList.toggle('sidebar-collapsed', collapsed);
}
