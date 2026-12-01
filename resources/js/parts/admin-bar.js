const adminBar = document.getElementById('alt-admin-bar')

if (adminBar) {
    new ResizeObserver(() => {
        document.documentElement.style.setProperty('--admin-bar-height', `${adminBar.offsetHeight}px`)
    }).observe(adminBar)
}
