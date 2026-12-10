// Robokart desktop application — Electron main process
const { app, BrowserWindow, Menu, shell, dialog, session, nativeImage } = require('electron')
const path = require('node:path')
const fs = require('node:fs')

const APP_NAME = 'Robokart'
const WEB_ROOT = path.join(__dirname, 'web')
const INDEX = path.join(WEB_ROOT, 'index.html')
const ICON = path.join(__dirname, 'build', 'icon.png')
const STATE_FILE = () => path.join(app.getPath('userData'), 'window-state.json')

app.setName(APP_NAME)
if (process.platform === 'win32') app.setAppUserModelId('com.robokart.desktop')

/** @type {BrowserWindow | null} */
let win = null

function loadState() {
  try { return JSON.parse(fs.readFileSync(STATE_FILE(), 'utf8')) } catch { return {} }
}
function saveState() {
  if (!win || win.isDestroyed()) return
  try {
    const bounds = win.getNormalBounds()
    fs.writeFileSync(STATE_FILE(), JSON.stringify({ bounds, maximized: win.isMaximized() }))
  } catch { /* non-critical */ }
}

const isAppUrl = (url) => url.startsWith('file://')
const isSafeExternal = (url) => /^(https?:|mailto:|tel:)/i.test(url)

function openExternal(url) {
  if (isSafeExternal(url)) shell.openExternal(url)
}

function goTo(hash) {
  if (!win) return
  win.webContents.executeJavaScript(
    // The site uses hash routing (#/demo/...), so setting location.hash lets the page switch views and scroll.
    `location.hash = ${JSON.stringify(hash)}; try { document.querySelector(${JSON.stringify(hash)})?.scrollIntoView({behavior:"smooth"}) } catch {}`,
  ).catch(() => {})
}

async function saveProfilePdf() {
  const src = path.join(WEB_ROOT, 'Robokart-Company-Profile.pdf')
  if (!fs.existsSync(src)) return
  const { canceled, filePath } = await dialog.showSaveDialog(win, {
    title: 'Save Robokart company profile',
    defaultPath: path.join(app.getPath('downloads'), 'Robokart-Company-Profile.pdf'),
    filters: [{ name: 'PDF', extensions: ['pdf'] }],
  })
  if (!canceled && filePath) {
    fs.copyFileSync(src, filePath)
    shell.showItemInFolder(filePath)
  }
}

function buildMenu() {
  const sections = [
    ['Home', '#top'], ['About', '#about'], ['Labs', '#solutions'], ['Technology', '#platforms'],
    ['Our Work', '#work'], ['Gallery', '#gallery'], ['Contact', '#contact'], ['Lab Demos', '#/demo'],
  ]
  /** @type {Electron.MenuItemConstructorOptions[]} */
  const template = [
    {
      label: 'File',
      submenu: [
        { label: 'Save Company Profile (PDF)…', accelerator: 'CmdOrCtrl+S', click: saveProfilePdf },
        { type: 'separator' },
        { role: 'quit', label: 'Exit' },
      ],
    },
    {
      label: 'Go',
      submenu: sections.map(([label, hash], i) => ({
        label, accelerator: `CmdOrCtrl+${i + 1}`, click: () => goTo(hash),
      })),
    },
    {
      label: 'View',
      submenu: [
        {
          label: 'Toggle Light / Dark Theme', accelerator: 'CmdOrCtrl+T',
          click: () => win?.webContents.executeJavaScript("document.querySelector('[role=switch]')?.click()").catch(() => {}),
        },
        { type: 'separator' },
        { role: 'reload' },
        { type: 'separator' },
        { role: 'resetZoom' }, { role: 'zoomIn' }, { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen', accelerator: 'F11' },
        ...(app.isPackaged ? [] : [{ type: 'separator' }, { role: 'toggleDevTools' }]),
      ],
    },
    {
      label: 'Help',
      submenu: [
        { label: 'Visit robokart.com', click: () => openExternal('https://robokart.com') },
        { label: 'Email Robokart', click: () => openExternal('mailto:abhishek@robokart.com') },
        { type: 'separator' },
        {
          label: `About ${APP_NAME}`,
          click: () => dialog.showMessageBox(win, {
            type: 'info',
            title: `About ${APP_NAME}`,
            message: `${APP_NAME} ${app.getVersion()}`,
            detail: 'Transforming kids from consumers to creators of technology.\n\nPlot No 116 RCS-6, Shivkrupa CHS, Gorai 1, Borivali West, Mumbai, Maharashtra 400091\nabhishek@robokart.com · +91 91525 58593',
            icon: nativeImage.createFromPath(ICON),
          }),
        },
      ],
    },
  ]
  Menu.setApplicationMenu(Menu.buildFromTemplate(template))
}

function createWindow() {
  const state = loadState()
  win = new BrowserWindow({
    title: APP_NAME,
    icon: ICON,
    width: state.bounds?.width ?? 1360,
    height: state.bounds?.height ?? 860,
    x: state.bounds?.x,
    y: state.bounds?.y,
    minWidth: 960,
    minHeight: 640,
    backgroundColor: '#060a1c',
    show: false,
    autoHideMenuBar: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      spellcheck: false,
      devTools: !app.isPackaged,
    },
  })
  if (state.maximized) win.maximize()

  win.once('ready-to-show', () => win?.show())
  win.on('page-title-updated', (e) => { e.preventDefault(); win?.setTitle(APP_NAME) })
  win.on('close', saveState)
  win.on('closed', () => { win = null })

  // Links that open new windows (target=_blank) go to the system browser / mail / phone app.
  win.webContents.setWindowOpenHandler(({ url }) => {
    openExternal(url)
    return { action: 'deny' }
  })
  // Keep the app on its own pages; anything else (mailto:, WhatsApp, websites) opens externally.
  win.webContents.on('will-navigate', (e, url) => {
    if (isAppUrl(url)) return
    e.preventDefault()
    openExternal(url)
  })

  // "Company profile (PDF)" download links → native Save dialog.
  win.webContents.session.on('will-download', (_e, item) => {
    item.setSaveDialogOptions({
      title: 'Save file',
      defaultPath: path.join(app.getPath('downloads'), item.getFilename()),
    })
  })

  win.webContents.on('render-process-gone', () => {
    dialog.showErrorBox(APP_NAME, 'Something went wrong while displaying the page. The window will reload.')
    win?.reload()
  })

  win.loadFile(INDEX).catch((err) => {
    dialog.showErrorBox(APP_NAME, `Could not load the application content.\n\n${err.message}`)
  })
}

if (!app.requestSingleInstanceLock()) {
  app.quit()
} else {
  app.on('second-instance', () => {
    if (!win) return
    if (win.isMinimized()) win.restore()
    win.focus()
  })

  app.whenReady().then(() => {
    // No camera / mic / location etc. is ever needed.
    session.defaultSession.setPermissionRequestHandler((_wc, _perm, cb) => cb(false))
    buildMenu()
    createWindow()
    app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow() })
  })

  app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit() })
}
