// Description: Restore the site mode before CSS loads, then connect the shared sun and moon button.
(function () {
    "use strict";
    // Scope the setting to this installation, including sites in different subdirectories.
    var var_6b8b12f4_key_str = "ritchey_swg_theme:" + new URL("./", document.currentScript.src).pathname;
    // Inspect the browser preference unless this visitor has explicitly chosen a mode.
    var var_6b8b12f4_media_obj = window.matchMedia("(prefers-color-scheme: dark)");
    // Keep the current selection in memory if storage is blocked.
    var var_6b8b12f4_choice_str = "";
    // Read only recognized values from local storage.
    function fun_6b8b12f4_restore() {
        try {
            var var_6b8b12f4_value_str = localStorage.getItem(var_6b8b12f4_key_str);
            // Ignore stale values from other implementations.
            if (var_6b8b12f4_value_str === "day" || var_6b8b12f4_value_str === "night") {
                var_6b8b12f4_choice_str = var_6b8b12f4_value_str;
            } else {
                var_6b8b12f4_choice_str = "";
            }
        } catch (var_6b8b12f4_error_obj) {
            // A private window can still switch for the current page.
        }
        fun_6b8b12f4_apply();
    }
    // Update the document and advertise the opposite mode on the button.
    function fun_6b8b12f4_apply() {
        var var_6b8b12f4_mode_str = var_6b8b12f4_choice_str;
        // Use a browser default until the first explicit selection.
        if (var_6b8b12f4_mode_str === "") {
            var_6b8b12f4_mode_str = "day";
            if (var_6b8b12f4_media_obj.matches === true) {
                var_6b8b12f4_mode_str = "night";
            }
        }
        // The first call occurs before the header is parsed.
        document.documentElement.dataset.theme = var_6b8b12f4_mode_str;
        var var_6b8b12f4_button_obj = document.querySelector("[data-theme-toggle]");
        if (var_6b8b12f4_button_obj === null) { return; }
        // Reflect the next action with the reference project's icon and accessible label.
        var var_6b8b12f4_target_str = "night";
        if (var_6b8b12f4_mode_str === "night") { var_6b8b12f4_target_str = "day"; }
        var_6b8b12f4_button_obj.dataset.targetTheme = var_6b8b12f4_target_str;
        var_6b8b12f4_button_obj.title = "Switch to " + var_6b8b12f4_target_str + " theme";
        var_6b8b12f4_button_obj.setAttribute("aria-label", var_6b8b12f4_button_obj.title);
        var_6b8b12f4_button_obj.setAttribute("aria-pressed", String(var_6b8b12f4_mode_str === "night"));
        document.documentElement.classList.add("mode_ready");
    }
    // Set the palette before first paint.
    fun_6b8b12f4_restore();
    // Attach one handler after the common header exists.
    document.addEventListener("DOMContentLoaded", function () {
        fun_6b8b12f4_apply();
        var var_6b8b12f4_toggle_obj = document.querySelector("[data-theme-toggle]");
        if (var_6b8b12f4_toggle_obj === null) { return; }
        var_6b8b12f4_toggle_obj.addEventListener("click", function () {
            // Apply immediately even if the browser disallows storage.
            var_6b8b12f4_choice_str = var_6b8b12f4_toggle_obj.dataset.targetTheme;
            fun_6b8b12f4_apply();
            try {
                localStorage.setItem(var_6b8b12f4_key_str, var_6b8b12f4_choice_str);
            } catch (var_6b8b12f4_error_obj) {
                // Retain the in-memory choice.
            }
        });
    });
    // Reflect changes from other tabs and the browser's page cache.
    window.addEventListener("storage", fun_6b8b12f4_restore);
    window.addEventListener("pageshow", fun_6b8b12f4_restore);
    // Follow system changes only while the visitor has no saved preference.
    if (typeof var_6b8b12f4_media_obj.addEventListener === "function") {
        var_6b8b12f4_media_obj.addEventListener("change", fun_6b8b12f4_apply);
    }
}());
