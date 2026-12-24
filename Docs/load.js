// Description: Extract Content from the complete RCFF record supplied by a classic script.
function fun_77e3a804_read(var_77e3a804_path_str, var_77e3a804_record_str) {
    if (typeof var_77e3a804_record_str !== "string") { throw new Error(var_77e3a804_path_str); }
    // Normalize line endings and remove a possible byte order mark.
    var var_77e3a804_text_str = var_77e3a804_record_str.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
    // Walk top-level fields so labels inside multiline values remain literal.
    var var_77e3a804_lines_arr = var_77e3a804_text_str.split("\n");
    var var_77e3a804_name_str = "";
    var var_77e3a804_content_uns = null;
    for (var var_77e3a804_index_num = 0; var_77e3a804_index_num < var_77e3a804_lines_arr.length; var_77e3a804_index_num += 1) {
        // Skip blank separators between entries.
        if (var_77e3a804_lines_arr[var_77e3a804_index_num].trim() === "") { continue; }
        var var_77e3a804_field_arr = var_77e3a804_lines_arr[var_77e3a804_index_num].match(/^([^:]+):(?:[ \t](.*))?$/);
        if (var_77e3a804_field_arr === null) { throw new Error(var_77e3a804_path_str); }
        // A blank field can introduce a multiline block or disable a setting.
        var var_77e3a804_value_str = "";
        if (var_77e3a804_field_arr[2] !== undefined) { var_77e3a804_value_str = var_77e3a804_field_arr[2]; }
        var var_77e3a804_marker_str = var_77e3a804_lines_arr[var_77e3a804_index_num + 1];
        if (var_77e3a804_value_str.trim() === "" && /^"(?:&[a-z0-9]+)?$/.test(var_77e3a804_marker_str) === true) {
            // Only an exact match can close this block, preserving embedded quotes.
            var var_77e3a804_end_num = var_77e3a804_lines_arr.indexOf(var_77e3a804_marker_str, var_77e3a804_index_num + 2);
            if (var_77e3a804_end_num === -1) { throw new Error(var_77e3a804_path_str); }
            var_77e3a804_value_str = var_77e3a804_lines_arr.slice(var_77e3a804_index_num + 2, var_77e3a804_end_num).join("\n");
            var_77e3a804_index_num = var_77e3a804_end_num;
        }
        // Keep metadata outside the value returned to the page.
        if (var_77e3a804_field_arr[1] === "Name") { var_77e3a804_name_str = var_77e3a804_value_str.trim(); }
        if (var_77e3a804_field_arr[1] === "Content") { var_77e3a804_content_uns = var_77e3a804_value_str; }
    }
    if (var_77e3a804_name_str === "" || var_77e3a804_content_uns === null) { throw new Error(var_77e3a804_path_str); }
    return var_77e3a804_content_uns;
}

// Description: An absent or unreadable setting disables only its own feature.
function fun_77e3a804_setting(var_77e3a804_name_str, var_77e3a804_record_str) {
    try {
        return fun_77e3a804_read(var_77e3a804_name_str + ".conf.js", var_77e3a804_record_str).trim();
    } catch (var_77e3a804_error_obj) {
        console.warn("Cannot read setting", var_77e3a804_name_str);
        return "";
    }
}

// Description: Allow relative parent links and absolute web destinations.
function fun_77e3a804_web(var_77e3a804_url_str, var_77e3a804_relative_boo) {
    if (var_77e3a804_url_str === "") { return false; }
    try {
        var var_77e3a804_parsed_obj;
        if (var_77e3a804_relative_boo === true) {
            var_77e3a804_parsed_obj = new URL(var_77e3a804_url_str, document.baseURI);
            // A relative parent can also point to a neighbouring local directory.
            if (location.protocol === "file:" && var_77e3a804_parsed_obj.protocol === "file:" &&
                var_77e3a804_parsed_obj.host === "" && /^\.{1,2}\//.test(var_77e3a804_url_str) === true) { return true; }
        } else {
            var_77e3a804_parsed_obj = new URL(var_77e3a804_url_str);
        }
        return var_77e3a804_parsed_obj.protocol === "https:" || var_77e3a804_parsed_obj.protocol === "http:";
    } catch (var_77e3a804_error_obj) {
        return false;
    }
}

// Description: Load all files together and start the timer only after rendering.
function fun_77e3a804_display() {
    var var_77e3a804_error_obj = document.getElementById("error");
    try {
        // Optional scripts can be missing. A missing Content File stops the redirect.
        var var_77e3a804_markup_str = fun_77e3a804_read("Markup.cont.js", window.var_77e3a804_markup_str);
        var var_77e3a804_title_str = fun_77e3a804_setting("Page Title", window.var_77e3a804_title_str);
        var var_77e3a804_parent_str = fun_77e3a804_setting("Parent URL", window.var_77e3a804_parent_str);
        var var_77e3a804_destination_str = fun_77e3a804_setting("Destination URL", window.var_77e3a804_destination_str);
        // Keep the identifier in browser chrome only.
        if (var_77e3a804_title_str !== "") { document.title = var_77e3a804_title_str; }
        if (fun_77e3a804_web(var_77e3a804_parent_str, true) === true) {
            document.getElementById("parent_button").href = var_77e3a804_parent_str;
            document.getElementById("header_section_1").hidden = false;
        }
        // Citation metadata never triggers navigation.
        fun_f314aa79_render(var_77e3a804_markup_str);
        if (fun_77e3a804_web(var_77e3a804_destination_str, false) === true) {
            fun_c913c951_redirect(var_77e3a804_destination_str);
        }
    } catch (var_77e3a804_failure_obj) {
        // Leave a readable error in place instead of redirecting on failure.
        var_77e3a804_error_obj.textContent = "Could not load Markup.cont.js. Check the file and its Content delimiters.";

        var_77e3a804_error_obj.hidden = false;
        console.error(var_77e3a804_failure_obj);
    }
}

// Deferred scripts execute in document order on disk and on a web server.
document.addEventListener("DOMContentLoaded", fun_77e3a804_display);
