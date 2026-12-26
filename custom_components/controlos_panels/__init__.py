"""ControlOS Panels — registers the ControlOS sidebar page in Home Assistant."""

from __future__ import annotations

from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from .const import (
    CONF_REQUIRE_ADMIN,
    CONF_SIDEBAR_TITLE,
    DEFAULT_ICON,
    DEFAULT_REQUIRE_ADMIN,
    DEFAULT_TITLE,
    DOMAIN,
    STATIC_URL,
    URL_PATH,
    VERSION,
    WEBCOMPONENT_NAME,
)

STATIC_REGISTERED_KEY = f"{DOMAIN}_static_registered"


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Serve the frontend JS and register the ControlOS sidebar panel."""
    if not hass.data.get(STATIC_REGISTERED_KEY):
        js_path = Path(__file__).parent / "www" / "controlos-panels.js"
        await hass.http.async_register_static_paths(
            [StaticPathConfig(STATIC_URL, str(js_path), cache_headers=True)]
        )
        hass.data[STATIC_REGISTERED_KEY] = True

    title = entry.options.get(
        CONF_SIDEBAR_TITLE, entry.data.get(CONF_SIDEBAR_TITLE, DEFAULT_TITLE)
    )
    require_admin = entry.options.get(
        CONF_REQUIRE_ADMIN, entry.data.get(CONF_REQUIRE_ADMIN, DEFAULT_REQUIRE_ADMIN)
    )

    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=URL_PATH,
        webcomponent_name=WEBCOMPONENT_NAME,
        sidebar_title=title or DEFAULT_TITLE,
        sidebar_icon=DEFAULT_ICON,
        module_url=f"{STATIC_URL}?v={VERSION}",
        require_admin=bool(require_admin),
        config_panel_domain=DOMAIN,
    )

    entry.async_on_unload(entry.add_update_listener(_async_reload_entry))
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Remove the ControlOS sidebar panel when unloaded."""
    frontend.async_remove_panel(hass, URL_PATH)
    return True


async def _async_reload_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Reload entry when options change."""
    await hass.config_entries.async_reload(entry.entry_id)
