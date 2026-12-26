# ControlOS Releases & Home Assistant Panels

Public firmware downloads, auto-update feed, and the HACS companion integration for managing all your ControlOS wall panels from one page in Home Assistant.

---

# ControlOS Panels

One page in Home Assistant for every ControlOS panel in the house: see their live Home
screens (with the live gate/boiler/timer strip and tap-to-toggle tiles), jump any panel to
any screen, run panel timers, check live Wi-Fi/memory/uptime diagnostics and SD card
status (including opening picture upload and viewing the 4-digit upload code from HA),
change theme, language, brightness, night dimming, sleep times, and update settings on
several panels at once, arrange tiles, pick devices/sensors/scenes/weather alerts, and
wake, sleep, lock, identify, notify, restart, or bulk-update panels without walking to
the wall.

The panels themselves do **not** depend on this page — everything runs through ESPHome's
native Home Assistant API (`Allow the device to perform Home Assistant actions`).

---

## Install (Recommended: HACS — zero YAML)

Works on every Home Assistant install (OS, Container, Supervised, Core) and updates in one
click through HACS.

1. Click to open this repository in HACS (or add `https://github.com/icdmkg2/ControlOS-releases` as a custom **Integration** repository in HACS):

   [![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=icdmkg2&repository=ControlOS-releases&category=integration)

2. Click **Download**, then restart Home Assistant.
3. Click to add the integration (or go to **Settings → Devices & services → Add integration → ControlOS Panels**):

   [![Open your Home Assistant instance and start setting up a new integration.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=controlos_panels)

4. Open **ControlOS** in the sidebar. (You can rename the sidebar title or toggle admin-only
   access anytime under **Settings → Devices & services → ControlOS Panels → Configure**.)

---

## Alternative Install (Without HACS: standalone `panel_custom`)

If you prefer not to use HACS, you can still load the single JavaScript file directly:

1. Download `controlos-panels.js` into your Home Assistant `config/www/` folder. From the
   Home Assistant Terminal & SSH add-on:

   ```sh
   mkdir -p /config/www && curl -fsSL https://github.com/icdmkg2/ControlOS-releases/releases/latest/download/controlos-panels.js -o /config/www/controlos-panels.js
   ```

2. Add to `configuration.yaml` and restart Home Assistant:

   ```yaml
   panel_custom:
     - name: controlos-panels
       url_path: controlos
       sidebar_title: ControlOS
       sidebar_icon: mdi:tablet-dashboard
       module_url: /local/controlos-panels.js
       require_admin: true
   ```

3. Open **ControlOS** in the sidebar.

---

## Good to know

- **Web UI** in the header shows the version of the JavaScript your browser loaded.
  Each screen's firmware version is shown separately.
- To name a screen ("Living room"), click the pencil icon next to its name in the editor (or rename its device in Home Assistant).
- Previews are drawn by the browser using your live Home Assistant states; nothing is streamed
  from a panel.
- Changes for an offline panel are queued in the browser and sent automatically when the panel
  reconnects.
- Changing devices or Home tile sensors restarts the panel once nobody is touching it.
- No Wi-Fi passwords or screen lock code ever leave a panel.
- Every panel adds the end of its MAC address to its name (`controlos-a1b2c3`), so several
  can live in one Home Assistant. A panel that was added before this changes its name on
  update: its actions are renamed too, so automations that call `esphome.controlos_notify`
  must use the new name (`esphome.controlos_a1b2c3_notify`).
